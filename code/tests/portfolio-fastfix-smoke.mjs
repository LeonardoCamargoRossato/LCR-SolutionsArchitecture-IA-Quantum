/** Focused release smoke for approved portfolio FastFix changes. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const base = 'http://127.0.0.1:4173/LCR-SolutionsArchitecture-IA-Quantum/'
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
  stdio: 'ignore',
  detached: true,
})
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
let browser
try {
  let ready = false
  for (let i = 0; i < 80; i++) {
    try { if ((await fetch(base)).ok) { ready = true; break } } catch {}
    if (server.exitCode !== null) throw new Error('Vite preview exited before startup')
    await pause(250)
  }
  assert(ready, 'Production preview did not start')
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.addInitScript(() => {
    localStorage.setItem('portfolio-locale', 'en-US')
    localStorage.setItem('portfolio-theme', 'light')
  })
  await page.goto(base + '#/?portal=skip')
  const selected = page.locator('.selected-grid .project-card')
  const additional = page.locator('.more-projects-grid .project-card')
  await selected.first().waitFor()
  assert.equal(await selected.count(), 3, 'Selected Work must keep its three projects')
  assert.deepEqual(await selected.evaluateAll(cards => cards.map(card => card.getAttribute('href'))), [
    '#/projects/foton-hub', '#/projects/animefinder', '#/projects/cities-comparing',
  ])
  assert.equal(await additional.count(), 7, 'Seven Additional Work cards must start visible')
  const more = page.locator('.additional-work-toggle')
  assert.equal((await more.innerText()).trim(), 'Read more')
  const initialTags = await page.locator('.selected-grid .project-card,.more-projects-grid .project-card')
    .evaluateAll(cards => cards.map(card => card.querySelectorAll('.tech-list span').length))
  assert(initialTags.every(count => count === 3), 'Visible cards must each have exactly three competencies')
  await more.click()
  await page.waitForFunction(() => document.querySelectorAll('.more-projects-grid .project-card').length === 10)
  assert.equal((await more.innerText()).trim(), 'Show less')
  const expectedOrder = [
    'hamlet', 'webseer', 'metcompb-landing-page', 'speaker-portfolio',
    'quantum-education-apps', 'operational-excellence', 'ce235-real-time-systems',
    'lcr-portfolio', 'lcr-researchhub', 'embedded-control-platform',
  ].map(slug => '#/projects/' + slug)
  assert.deepEqual(await additional.evaluateAll(cards => cards.map(card => card.getAttribute('href'))), expectedOrder)
  const allTags = await page.locator('.selected-grid .project-card,.more-projects-grid .project-card')
    .evaluateAll(cards => cards.map(card => card.querySelectorAll('.tech-list span').length))
  assert(allTags.every(count => count === 3), 'All expanded cards must have exactly three competencies')
  const webseer = page.locator('.more-projects-grid .project-card[href="#/projects/webseer"]')
  assert.deepEqual(await webseer.locator('.tech-list span').allTextContents(), ['Text Mining', 'Graph Analysis', 'Visual Analytics'])
  await more.click()
  await page.waitForFunction(() => document.querySelectorAll('.more-projects-grid .project-card').length === 7)
  assert.equal((await more.innerText()).trim(), 'Read more')

  await page.goto(base + '#/projects/cities-comparing', { waitUntil: 'networkidle' })
  await page.locator('.case-story-hero h1').waitFor({ state: 'visible' })
  const citiesText = await page.locator('.case-story-hero').innerText()
  assert(!/SQL|PostgreSQL|CRUD/.test(citiesText), 'Cities Comparison must not claim SQL/database use')

  await page.goto(base + '#/projects/operational-excellence', { waitUntil: 'networkidle' })
  await page.locator('.case-story-hero h1').waitFor({ state: 'visible' })
  assert.match(await page.locator('.case-story-hero h1').innerText(), /Operational Excellence/)
  assert.equal(await page.locator('.not-found').count(), 0, 'Operational Excellence route must resolve')
  assert.match((await page.locator('main').innerText()).toLowerCase(), /research in progress|research workflow/)
  const operationalCarousel = page.locator('[data-standard-structure="project-carousel"]')
  const operationalPreview = operationalCarousel.locator('.case-story-cover img.progressive-image-main')
  await operationalPreview.waitFor({ state: 'visible' })
  assert.match(await operationalPreview.getAttribute('src'), /operational-excellence-01-research-hero\.webp$/)
  assert.equal(await operationalCarousel.locator('.case-hero-thumbnails button').count(), 7, 'Operational Excellence must show seven ordered slides')
  await operationalCarousel.locator('.case-story-cover').click()
  const fullImage = page.locator('.image-lightbox img')
  await fullImage.waitFor({ state: 'visible' })
  assert.match(await fullImage.getAttribute('src'), /operational-excellence-01-research-hero\.png$/)
  await page.locator('.image-lightbox button[aria-label="Close"]').click()

  await page.locator('.language-picker-trigger').click()
  await page.locator('.language-picker-option').filter({ hasText: 'PT BR' }).click()
  await page.waitForFunction(() => document.documentElement.lang === 'pt-BR')
  await page.goto(base + '#/?portal=skip')
  await page.locator('.additional-work-toggle').waitFor({ state: 'visible' })
  assert.equal((await page.locator('.additional-work-toggle').innerText()).trim(), 'Ver mais')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.additional-work-toggle').waitFor({ state: 'visible' })
  await page.locator('.additional-work-toggle').click()
  await page.waitForFunction(() => document.querySelectorAll('.more-projects-grid .project-card').length === 10)
  assert.equal((await page.locator('.additional-work-toggle').innerText()).trim(), 'Ver menos')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'Mobile layout must not overflow horizontally')
  await page.goto(base + '#/projects/operational-excellence', { waitUntil: 'networkidle' })
  await page.locator('.case-story-hero h1').waitFor({ state: 'visible' })
  assert.equal(await page.locator('.not-found').count(), 0)
  console.log('PASS FastFix portfolio smoke: order, collapse, tags, Cities content, Operational Excellence route, PT-BR and mobile')
} finally {
  if (browser) await browser.close()
  try { process.kill(-server.pid, 'SIGTERM') } catch {}
}
