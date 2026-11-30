"""Risk-based CI: classify the actual Git diff; unknown scope always runs full QA."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess

PIN = "70b8ca742c478c41323fdfd31890dae37ccc7ab7"
ROOT = Path(__file__).resolve().parents[3]
APP = ROOT / "code"
GROUPS = ("hero", "portfolio", "lab", "performance", "static")
FAST_FILES = {"README.md", "code/src/components/Footer.tsx", "code/src/components/SocialLinks.tsx"}
HERO_FILES = {"code/src/components/Header.tsx", "code/src/components/header/header-controls.css",
              "code/src/components/HeroTypeTitle.tsx"}
VIEWER_FILES = {"code/src/components/ImageLightbox.tsx", "code/src/components/AboutGalleryLightbox.tsx",
                "code/src/components/AboutGallery.tsx", "code/src/components/WorkflowDocuments.tsx",
                "code/src/estruturas-padroes/carrossel-projetos/ProjectCarousel.tsx",
                "code/src/features/test-component-lab/components/ImageViewerLab.tsx"}
VIEWER_PREFIX = "code/src/components/image-viewer/"
CORE = "LCR_TEST_ISOLATION"
LEGACY = ["hero-v2-ci","hero-v14-wide-ci","loading-portal-home-ci","ai-positioning-ci","about-animefinder-gallery-ci","about-compact-retirement-ci","about-gallery-frontend-ci","ce235-cover-ci","cities-carousel-layout-ci","cities-comparing-series-ci","institution-logos-svg-ci","portfolio-carousel-unified-ci","portfolio-cover-browser","portfolio-retired-project-regression","loading-portal-lab-ci","loading-portal-v2-lab-ci","test-component-lab-ci","test-component-lab-v2-ci","image-demand-ci","loading-portal-v2-benchmark","portal-performance-hotfix","design-skills-ci","social-sharing-ci","about-gallery-jpg-png-webp","portfolio-cover-migration"]
CORE_TRANSFORMS = [
    ("  group: isolation-${{ github.ref }}\n  cancel-in-progress: true", "  group: isolation-${{ github.event_name }}-${{ github.ref }}\n  cancel-in-progress: ${{ github.event_name == 'pull_request' }}"),
    ("  workflow_dispatch:\n  workflow_call:", "  workflow_dispatch:\n  schedule:\n    - cron: '17 5 * * 1'\n  workflow_call:"),
    ("  isolation:\n    runs-on:", "  isolation:\n    needs: quality-plan\n    runs-on:"),
    ("      - name: Reconstruct immutable pre-change baseline with local fixture\n", "      - name: Quick public route smoke\n        run: npm run test:isolated -- node tests/isolation/RiskSmoke.test.mjs\n      - name: Targeted mobile viewer gestures\n        if: needs.quality-plan.outputs.mode != 'critical' && needs.quality-plan.outputs.mobile == 'true'\n        run: npm run test:isolated -- node tests/isolation/MobileViewerFocused.test.mjs\n      - name: Reconstruct immutable pre-change baseline with local fixture\n        if: needs.quality-plan.outputs.mode == 'critical'\n"),
    ("      - name: Install pinned historical diagram encoder\n", "      - name: Install pinned historical diagram encoder\n        if: needs.quality-plan.outputs.mode == 'critical'\n"),
    ("      - name: Reconstruct audited main with its own lockfile and isolated fixture\n", "      - name: Reconstruct audited main with its own lockfile and isolated fixture\n        if: needs.quality-plan.outputs.mode == 'critical'\n"),
    ("      - name: Compare audited main, candidate and offline public content\n", "      - name: Compare audited main, candidate and offline public content\n        if: needs.quality-plan.outputs.mode == 'critical'\n"),
    ("      - name: Compare baseline and candidate screenshots and case content\n        if: always()", "      - name: Compare baseline and candidate screenshots and case content\n        if: always() && needs.quality-plan.outputs.mode == 'critical'"),
    ("  quality-plan:\n    name: Quality transition inventory\n", "  quality-plan:\n    name: Quality transition inventory\n    outputs:\n      mode: ${{ steps.scope.outputs.mode }}\n      shards: ${{ steps.scope.outputs.shards }}\n      mobile: ${{ steps.scope.outputs.mobile }}\n"),
    ("      - run: python3 scripts/ci/check_source.py\n      - uses: actions/upload-artifact@v4\n", "      - run: python3 scripts/ci/check_source.py\n      - name: Compute fail-closed risk scope from Git diff\n        id: scope\n        run: python3 scripts/ci/risk_policy.py --emit\n      - uses: actions/upload-artifact@v4\n"),
    ("    needs: quality-plan\n    runs-on: ubuntu-24.04\n    timeout-minutes: 30", "    needs: quality-plan\n    if: needs.quality-plan.outputs.shards != '[]'\n    runs-on: ubuntu-24.04\n    timeout-minutes: 30"),
    ("        shard: [hero, portfolio, lab, performance, static]", "        shard: ${{ fromJSON(needs.quality-plan.outputs.shards) }}"),
    ("      - name: Require all comparison shards\n        env:\n          RESULT: ${{ needs.quality-shadow.result }}\n        run: test \"$RESULT\" = success", "      - name: Require selected comparison shards\n        env:\n          RESULT: ${{ needs.quality-shadow.result }}\n          SHARDS: ${{ needs.quality-plan.outputs.shards }}\n        run: |\n          if [ \"$SHARDS\" = '[]' ]; then test \"$RESULT\" = skipped; else test \"$RESULT\" = success; fi"),
    ("      - run: python3 scripts/ci/quality.py --verify /tmp/lcr-quality-evidence", "      - run: python3 scripts/ci/quality.py --verify /tmp/lcr-quality-evidence --risk-selected"),
]

def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)

def full(reason, paths=()):
    return {"mode": "critical", "shards": list(GROUPS), "mobile": True, "reason": reason, "paths": list(paths)}

def classify(changes):
    paths = [p for _, p in changes]
    if not changes or len(changes) > 12:
        return full("empty or broad diff", paths)
    shards = set()
    mobile = False
    mode = "fast"
    for status, p in changes:
        if status not in ("A", "M"):
            return full("deletion, type change or unknown status", paths)
        if p in FAST_FILES or re.fullmatch(r"documentation/[^/]+\.md", p):
            continue
        if p in HERO_FILES:
            mode = "standard"
            shards.add("hero")
        elif p in VIEWER_FILES or (p.startswith(VIEWER_PREFIX) and p.endswith((".ts", ".tsx", ".css"))):
            mode = "standard"
            shards.add("portfolio")
            mobile = True
            if p.endswith("ImageViewerLab.tsx"):
                shards.add("lab")
        elif p == "code/src/components/ContactForm.tsx":
            mode = "standard"
        else:
            return full("shared, sensitive or unmapped path: " + p, paths)
    return {"mode": mode, "shards": [g for g in GROUPS if g in shards],
            "mobile": mobile, "reason": "explicit impact allowlist", "paths": paths}

def event_plan():
    sha = git("rev-parse", "HEAD").decode().strip()
    try:
        event = os.environ.get("GITHUB_EVENT_NAME", "")
        if event not in ("pull_request", "push"):
            plan = full("manual, scheduled or unknown event")
        else:
            payload = json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text())
            base = payload["pull_request"]["base"]["sha"] if event == "pull_request" else payload["before"]
            if not re.fullmatch(r"[0-9a-f]{40}", base) or base == "0"*40:
                raise ValueError("missing base")
            if sha != os.environ.get("GITHUB_SHA"):
                raise ValueError("checkout mismatch")
            if event == "pull_request" and git("rev-parse", "HEAD^1").decode().strip() != base:
                raise ValueError("unexpected PR merge parent")
            subprocess.run(["git", "merge-base", "--is-ancestor", base, sha], cwd=ROOT, check=True)
            fields = git("diff", "--name-status", "--no-renames", "-z", base, sha).decode("utf-8").split("\0")
            fields = fields[:-1] if fields[-1] == "" else fields
            if len(fields) % 2:
                raise ValueError("invalid name-status output")
            plan = classify(list(zip(fields[::2], fields[1::2])))
            plan["base"] = base
    except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError):
        plan = full("cannot prove diff; fail closed")
    plan["sha"] = sha
    return plan

def expected_workflow(name, stable):
    if name == CORE:
        for old, new in CORE_TRANSFORMS:
            assert stable.count(old) == 1, "Core transform anchor missing"
            stable = stable.replace(old, new, 1)
        return stable
    if name in LEGACY:
        match = re.search(r"^on:\n[\s\S]*?(?=^[^\s#])", stable, re.M)
        assert match and "workflow_dispatch:" in match.group(), "Legacy trigger contract"
        return stable[:match.start()] + "on:\n  workflow_dispatch:\n\n" + stable[match.end():]
    return stable

def verify_cutover(name, stable, actual):
    assert actual == expected_workflow(name, stable), "Unapproved risk cutover: " + name

def self_test():
    def mode(*paths):
        return classify([("M", p) for p in paths])
    assert mode("README.md")["mode"] == "fast"
    assert mode("documentation/notes.md")["mode"] == "fast"
    assert mode("code/src/components/Footer.tsx")["mode"] == "fast"
    assert mode("code/src/components/Header.tsx")["shards"] == ["hero"]
    assert mode("code/src/components/image-viewer/geometry.ts")["mobile"]
    assert mode("code/src/components/ImageLightbox.tsx", "code/src/components/Header.tsx")["shards"] == ["hero", "portfolio"]
    assert mode("code/src/components/ContactForm.tsx")["mode"] == "standard"
    for p in ("code/package-lock.json", "code/src/App.tsx", "code/src/styles/global.css",
              "code/src/components/RouteScroll.tsx", ".github/workflows/deploy.yml", "code/tests/isolation/run.sh",
              "code/src/infrastructure/supabase/Auth.ts", "AGENTS.md", "unknown.txt"):
        assert mode("README.md", p)["mode"] == "critical", p
    assert classify([("D", "README.md")])["mode"] == "critical"
    assert classify([])["mode"] == "critical"
    assert classify([("M", "README.md")]*13)["mode"] == "critical"
    sample = "name: check\non:\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\npermissions:\n  contents: read\n"
    expected = expected_workflow(LEGACY[0], sample)
    verify_cutover(LEGACY[0], sample, expected)
    for changed in (expected.replace("contents: read", "contents: write"), expected.replace("workflow_dispatch:", "push:")):
        try:
            verify_cutover(LEGACY[0], sample, changed)
        except AssertionError:
            continue
        raise AssertionError("Unapproved change accepted")
    print("PASS risk scope, fail-closed escalation and trigger-only retirement")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--emit", action="store_true")
    args = parser.parse_args()
    self_test()
    plan = event_plan()
    print("RISK_PLAN", json.dumps(plan, ensure_ascii=False))
    if args.emit:
        out = APP / "test-results/quality"
        out.mkdir(parents=True, exist_ok=True)
        (out / "risk-plan.json").write_text(json.dumps(plan, indent=2) + "\n")
        with open(os.environ["GITHUB_OUTPUT"], "a") as stream:
            stream.write("mode="+plan["mode"]+"\nshards="+json.dumps(plan["shards"],separators=(",",":"))+
                         "\nmobile="+str(plan["mobile"]).lower()+"\n")

if __name__ == "__main__":
    main()
