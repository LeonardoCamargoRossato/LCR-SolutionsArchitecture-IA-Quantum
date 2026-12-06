/** Lightweight source smoke for low-risk Hero presentation fixes. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = path => readFile(new URL(path, import.meta.url), 'utf8')
const [title, home, styles, copy] = await Promise.all([
  read('../src/components/HeroTypeTitle.tsx'),
  read('../src/pages/Home.tsx'),
  read('../src/styles/home-motion.css'),
  read('../src/config/portfolioPositioning.ts'),
])

assert.match(title, /<h1[^>]*data-typing-complete="true">\{text\}<\/h1>/)
assert.doesNotMatch(title, /useEffect|useState|setTimeout|caret/i)

const heroStart = home.indexOf('<section className="hero ')
const heroEnd = home.indexOf('<section className="section selected-section"', heroStart)
assert(heroStart >= 0 && heroEnd > heroStart, 'Could not locate the Home Hero section')
const hero = home.slice(heroStart, heroEnd)
assert.doesNotMatch(hero, /data-reveal|--reveal-delay/)
assert.match(hero, /<InteractiveAiVisual locale=\{locale\}\s*\/>/, 'The right-side animated visual must remain mounted')
for (const skill of ['LLMs & AI Agents', 'RAG & Hybrid Retrieval', 'Data & Optimization', 'Quantum Computing']) {
  assert(copy.includes(skill), `Missing Hero specialization: ${skill}`)
}

assert.doesNotMatch(styles, /hero-type-caret|@keyframes hero-caret/)
assert.match(styles, /\.hero-v3-actions \.hero-specializations\s*\{\s*margin-top:\s*10px;/)
assert.match(styles, /\.hero-v3 \.hero-scientific-description\s*\{[^}]*max-width:\s*590px;[^}]*font-size:\s*12px;/)
assert.match(styles, /\.hero-v3-actions \.hero-actions\s*\{\s*margin-top:\s*20px;/)
assert.match(styles, /\.hero-v3-actions \.hero-actions \.button\s*\{\s*min-height:\s*40px;/)

console.log('PASS lightweight Hero FastFix smoke')
