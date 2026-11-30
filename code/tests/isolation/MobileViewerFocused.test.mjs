/** Reuse the existing multi-touch contract without reconstructing historical builds. */
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdir} from 'node:fs/promises'
import {chromium} from './Browser.mjs'
import {mobileImageViewerTests} from './MobileImageViewer.test.mjs'
const base='http://127.0.0.1:5192/LCR-SolutionsArchitecture-IA-Quantum/'
const out='test-results/isolation/mobile-focused'
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','5192','--strictPort'],{stdio:'ignore',detached:true})
let browser
try {
  let ready=false
  for(let i=0;i<100;i++){try{if((await fetch(base)).ok){ready=true;break}}catch{} await new Promise(r=>setTimeout(r,100))}
  assert(ready,'Local preview not ready')
  await mkdir(out,{recursive:true})
  browser=await chromium.launch({headless:true,args:['--no-sandbox']})
  const installFixture=async(page,offline)=>{
    assert(offline,'Focused viewer uses offline fixture only')
    await page.route('http://127.0.0.1:54321/rest/v1/**',r=>r.abort('failed'))
    await page.route('http://127.0.0.1:54321/storage/v1/**',r=>r.abort('failed'))
  }
  await mobileImageViewerTests(browser,base,out,installFixture)
} finally {
  if(browser)await browser.close()
  try{process.kill(-server.pid,'SIGTERM')}catch{}
}
