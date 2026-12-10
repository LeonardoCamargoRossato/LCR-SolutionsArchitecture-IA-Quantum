/** Current-tree route smoke; no historical build or production network. */
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdir,writeFile} from 'node:fs/promises'
import {chromium} from './Browser.mjs'
const base='http://127.0.0.1:5192/LCR-SolutionsArchitecture-IA-Quantum/'
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','5192','--strictPort'],{stdio:'ignore',detached:true})
let browser
const results=[]
try {
  let ready=false
  for(let i=0;i<100;i++){try{if((await fetch(base)).ok){ready=true;break}}catch{} await new Promise(r=>setTimeout(r,100))}
  assert(ready,'Local preview not ready')
  browser=await chromium.launch({headless:true,args:['--no-sandbox']})
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
    const context=await browser.newContext({viewport,reducedMotion:'reduce',isMobile:viewport.width<500,hasTouch:viewport.width<500})
    const page=await context.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(String(e)))
    page.on('response',r=>{if(r.request().resourceType()==='image'&&r.status()>=400)errors.push('Image '+r.status()+' '+r.url())})
    await page.route('http://127.0.0.1:54321/rest/v1/**',r=>r.abort('failed'))
    await page.route('http://127.0.0.1:54321/storage/v1/**',r=>r.abort('failed'))
    await page.goto(base+'#/?portal=skip')
    await page.locator('main.portfolio-home').waitFor()
    await page.waitForFunction(()=>document.querySelectorAll('.selected-grid .project-card-primary').length===3&&document.querySelectorAll('.more-projects-grid .project-card-compact').length===7)
    await page.locator('.footer').waitFor({state:'attached'})
    assert.equal(await page.locator('.footer .footer-links a').count(),3,'Missing footer social links')
    assert(await page.locator('.footer-email').getAttribute('href'),'Missing footer email')
    await page.locator('.about-gallery-card').first().waitFor({state:'attached'})
    assert.equal(await page.locator('.about-gallery-card').count(),10,'Missing About photos')
    assert((await page.locator('.about-social-list a').count())>0,'Missing About links')
    for(const slug of ['foton-hub','cities-comparing','animefinder','hamlet','webseer','metcompb-landing-page','speaker-portfolio','quantum-education-apps','ce235-real-time-systems','embedded-control-platform']){
      await page.goto(base+'#/projects/'+slug)
      const cover=page.locator('.case-story-cover')
      await cover.waitFor({state:'visible'})
      await cover.scrollIntoViewIfNeeded()
      await page.waitForFunction(()=>{const i=document.querySelector('.case-story-cover img');return i?.complete&&i.naturalWidth>0})
      assert.equal(await page.locator('.case-story-hero').getAttribute('data-case-slug'),slug,'Wrong case rendered')
      assert((await page.locator('main h1').first().textContent()).trim(),'Missing case title: '+slug)
      results.push({viewport,slug,passed:true})
    }
    await page.goto(base+'#/workflow')
    await page.locator('main.workflow-page').waitFor()
    await page.waitForFunction(()=>scrollY<3)
    assert.deepEqual(errors,[],'Browser or image errors')
    await context.close()
  }
} finally {
  if(browser)await browser.close()
  try{process.kill(-server.pid,'SIGTERM')}catch{}
  await mkdir('test-results/isolation',{recursive:true})
  await writeFile('test-results/isolation/risk-smoke.json',JSON.stringify(results,null,2))
}
console.log('PASS current-tree route smoke',results.length)
