# LCR quality gate — transition (ADR-0002)

Base: cf273ae6026c48e264c3ef80863abf458dc61fc4; last healthy deploy: [45491921726](https://github.com/LeonardoCamargoRossato/LCR-SolutionsArchitecture-IA-Quantum/actions/runs/45491921726).

The 32 original workflows are retained. The central executor inventories every original workflow, trigger, job, command, environment, action and artifact configuration against the pinned base, rejects unmapped workflows or changed legacy definitions, and executes five groups with one isolated build each. It deduplicates only identical isolated commands with identical explicit environments. Baseline comparison builds and all unique assertions remain. The core isolation job is unchanged; published smokes stay separate. The proposed deploy calls the same isolated gate at the actual main SHA before the production build; this remains unactivated until reviewed and merged. For this controlled PR, all changes run the complete shadow matrix without path filtering, including shared components, assets, docs and configuration. Temporary duplication is intentional for parity evidence, not the steady-state architecture.

## Commands
- `cd code && python3 scripts/ci/quality.py`: inventory and failure-propagation self-test.
- `cd code && python3 scripts/ci/quality.py --shard hero` (or portfolio, lab, performance, static): isolated commands, requiring the runner dependencies.
- `cd code && python3 scripts/ci/check_source.py`: changed-source whitespace, high-confidence secret patterns and required docs.
- `cd code && python3 scripts/ci/check_source.py --artifact dist`: public artifact checks.
- CI artifacts include SHA, individual command exit status, duration and evidence. No real backend is authorized.

## Cutover conditions
The main branch API reports protected=false and no required checks; detailed protection endpoint is denied to the integration. Do not retire or rename legacy checks until owner confirms protection and the independent Auditor revalidates this comparison. Configure a required central status, verify failure blocks merge, and require exact-SHA QA evidence before production build/deploy. Preserve manual benchmarks, migration syntax and bounded post-deploy verification. No deployment is authorized from the PR branch. Manual release is restricted to main. The proposed release reuses the quality entrypoint with read-only permission and does not inherit production secrets. Publication jobs no longer cancel an in-progress release.

## Dependency audit resolution (PR #52)
The original audit artifact (run 45504825888) identified three independently affected package nodes, represented by nine advisory records: brace-expansion 1.1.18 (npm advisory IDs 1240100, 1240104, 1240108), source-map-js 1.2.1 (1241209), and Vite 6.4.3 (1242622, 1242651, 1242658, 1242724, 1242730). The lockfile-only safe remediation updated them to brace-expansion 1.1.22, source-map-js 1.2.4, and Vite 6.4.6; package.json was unchanged and no exception was added. The current locked dependency audit reports zero findings at every severity in run 45510674234.

Historical benchmark parity remains intact while using each pinned baseline's own lockfile: the central isolation baseline and the image-demand, Loading Portal V2, and portal-performance comparisons install historical dependencies in their own worktrees before network isolation. The verifier allows only these explicit setup changes and compares restored workflow definitions for all other content. Direct checks for these benchmark workflows passed in run 45510674234.

## Transition measurements and evidence
Run [45510674234](https://github.com/LeonardoCamargoRossato/LCR-SolutionsArchitecture-IA-Quantum/actions/runs/45510674234), branch head 98d51b6e06325bf473d5e45c039459019d058215, completed dependency audit, isolation, inventory, all five shadow groups, and transition parity successfully. GitHub's PR merge checkout SHA recorded by the performance artifact was 1812b16fc86ee47fe010ef08f7c0fc1d6384d9ed. The run artifacts are SHA-bound; parity summary artifact ID 14976300690 and inventory artifact ID 14975855509 are attached to the run.

The baseline inventory is 22 legacy workflow builds, 24 installs, and 11 duplicate test executions. The central five groups nominally use five candidate builds and five installs. Historical comparisons explicitly add four baseline builds and three baseline installs, for nine builds and eight installs including those comparisons. These are inventory counts, not measured savings. Legacy workflows still execute during this transition, so no realized operational savings are claimed.

## Remaining debt
No existing configured ESLint/Prettier baseline: changed-source whitespace is not full lint/format. Secret rules are high-confidence only, not comprehensive secret detection. Final cutover, complete lint/format and security policy and independent review remain pending. No savings claimed until legacy execution is actually retired. The main protection API currently reports protected=false, the rulesets listing is empty, and the detailed protection endpoint returns HTTP 403; administrative state therefore remains unverified. Rollback: revert transition commit; all original checks remain intact.


## Stage 03 — code-root integration (2026-11-26)

Stable main: `67e8877b02fc23352306f75c04a40f4085b1f716`; healthy deploy [45625400834](https://github.com/LeonardoCamargoRossato/LCR-SolutionsArchitecture-IA-Quantum/actions/runs/45625400834). Backup branch: `backup/pre-code-migration-20261126`. Recovery instructions: `documentation/LCR_CODE_ROOT_ROLLBACK_20261126.md`.

- Scripts and strict workflow path comparator: `7f018de4d985296c0254aa98758ea925121112d4`.
- Stable main integrated without replacing the code-root layout: `bb32817e917e6e693b25327d1d370750fd9d7b23`. All 57 asset Git blobs (113032100 bytes) identical to stable main; inventory retains 77 entries, original SHA-256 values and 31 reference mappings. Only destination path prefix changes. Package/lock and .gitattributes preserved.
- All 32 workflow files relocated: `697989440a17d297bb3db1a3db55c4f8294ae426`. Five shadow groups, historical worktrees, isolation, permissions, build and deployment checks preserved. The comparator checks original parity first, then permits only deterministic path relocation. Its synthetic rejection self-tests passed locally. No workflow retirement.
- Source and artifact checks now also verify canonical inventory size/SHA-256, alias consistency and mapped destinations. Candidate validation is pending CI.
- No runtime reference migration, Supabase changes, or production publish in this step. Full local clone was unavailable (DNS); tag creation unavailable in the connected GitHub tools, and no compiled Pages artifact was listed in the healthy run. No claim of full regression success before candidate CI and independent audit.

Stage 04 remains blocked until separate approval, merge, and healthy published deployment.

## Risk-based cutover — 2026-11-30

Pinned stable release: `70b8ca742c478c41323fdfd31890dae37ccc7ab7`, [healthy deploy 46510334029](https://github.com/LeonardoCamargoRossato/LCR-SolutionsArchitecture-IA-Quantum/actions/runs/46510334029) (10m20s from run start to update). The 32 workflows remain. The 25 specialized CI workflows will be manual-only; the central gate selects affected shards. The five published/manual checks and deploy remain unchanged. Critical/manual/weekly runs preserve all historical comparison commands. Deploy gates the exact main SHA and separately builds with production configuration; no fixture artifact or stale PR evidence is promoted.

Every scope retains source/asset and workflow policy, isolated preflight, build, Auth/Contact contract, quick offline route smoke, metadata and dependency audit. Standard selects mapped groups and the existing multi-touch contract when applicable. Unknown/shared paths, CI/test changes and deletions require complete historical gate. The previous structural verifier validates the pinned release; the new verifier permits explicit trigger/core transformations only. Parity recomputes scope and checks SHA-bound evidence. Separate shard builds remain where contexts are not proven equivalent.

Status: candidate implementation, not yet approved or merged. Benchmark savings and rollout require CI and independent review of the critical gate change. Rollback: revert all cutover commits together.

Scheduled/manual runs have distinct concurrency groups from push deploys; only obsolete PR runs may be cancelled. Full release validation remains mandatory for this cutover itself.
