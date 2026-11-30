
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import ts from 'typescript'

async function geometryTests(){
  const source=await readFile('src/components/image-viewer/geometry.ts','utf8')
  const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
  const {fit,fittedView,constrain,zoomAt,reframe,swipeDirection}=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'))
  const g=fit({width:300,height:600},{width:1536,height:1024})
  assert.equal(g.image.width,300);assert.equal(g.image.height,200)
  const z=zoomAt(fittedView(),3,{x:40,y:0},{x:40,y:0},g)
  assert.equal(z.x,-80);assert.equal(z.zoom,3)
  assert.deepEqual(constrain({zoom:1,x:999,y:-999},g),fittedView())
  assert.equal(constrain({zoom:3,x:999,y:-999},g).x,300)
  assert.equal(reframe(z,g,fit({width:600,height:300},{width:1536,height:1024})).zoom,3)
  assert.equal(swipeDirection({x:100,y:0},{x:20,y:4}),1)
  assert.equal(swipeDirection({x:0,y:0},{x:90,y:100}),0)
  assert.equal(swipeDirection({x:0,y:0},{x:10,y:0}),0)
  console.log('PASS viewer geometry: fit, focal zoom, limits, reframe, swipe')
}
const ready=page=>page.waitForFunction(()=>{const v=document.querySelector('.image-lightbox-viewport'),im=v?.querySelector('img');return im?.complete&&im.naturalWidth>0&&im.style.width&&v.clientWidth>0&&v.clientHeight>0})
const read=page=>page.locator('.image-lightbox-viewport').evaluate(el=>({zoom:Number(el.dataset.zoom),x:Number(el.dataset.panX),y:Number(el.dataset.panY),src:el.querySelector('img').currentSrc,w:el.clientWidth,h:el.clientHeight}))
const waitZoom=(page,predicate)=>page.waitForFunction(predicate)
const frame=page=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
const button=(page,name)=>page.getByRole('button',{name,exact:true})
const center=async page=>{const b=await page.locator('.image-lightbox-viewport').boundingBox();assert(b);return {x:Math.round(b.x+b.width/2),y:Math.round(b.y+b.height/2),w:b.width,h:b.height}}
async function touchDriver(context,page){
  const cdp=await context.newCDPSession(page)
  return (type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y,id])=>({x:Math.round(x),y:Math.round(y),id,radiusX:3,radiusY:3,force:1}))})
}
async function fitCheck(page){
  const v=await page.locator('.image-lightbox-viewport').evaluate(el=>{
    const img=el.querySelector('img'),a=el.getBoundingClientRect(),b=img.getBoundingClientRect()
    return {ratio:img.naturalWidth/img.naturalHeight,render:b.width/b.height,inside:b.left>=a.left-1&&b.right<=a.right+1&&b.top>=a.top-1&&b.bottom<=a.bottom+1}
  })
  assert(v.inside,'Fit clipped image');assert(Math.abs(v.ratio-v.render)<.02,'Distorted aspect ratio')
}
export async function mobileImageViewerTests(browser,base,out,installFixture){
  await geometryTests()
  const evidence=[]
  for(const [width,height] of [[320,568],[390,844],[430,932],[820,1180]]){
    const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'})
    const page=await context.newPage(),requests=[]
    page.on('request',r=>{if(r.resourceType()==='image')requests.push(r.url())})
    try{
      await page.goto(base+'#/test-component-lab?viewer=1')
      await button(page,'Open sample gallery').waitFor()
      assert.equal(requests.filter(x=>/\/PNG\/|LCR_Workflow_Agentes_Papeis_Funcoes\.png/.test(x)).length,0)
      const opener=button(page,'Open sample gallery')
      await opener.focus()
      await opener.click();await ready(page);await fitCheck(page)
      const touch=await touchDriver(context,page)
      let p=await center(page),initial=await read(page)
      const d=Math.min(42,p.w/7,p.h/7)
      const n=requests.length
      // CDP dispatches two real simultaneous contacts, not synthetic mouse events.
      await touch('touchStart',[[p.x-d,p.y,1],[p.x+d,p.y,2]])
      await touch('touchMove',[[p.x-2*d,p.y,1],[p.x+2*d,p.y,2]])
      // CDP's native touch path releases the explicitly identified point;
      // keep contact 2 active for the pinch-to-pan transition.
      await waitZoom(page,()=>Number(document.querySelector('.image-lightbox-viewport').dataset.zoom)>1.7)
      const beforePan=await read(page)
      await touch('touchEnd',[[p.x-2*d,p.y,1]])
      await touch('touchMove',[[p.x+2*d-25,p.y-25,2]])
      await touch('touchEnd',[])
      await waitZoom(page,()=>Number(document.querySelector('.image-lightbox-viewport').dataset.zoom)>1.7)
      const pinched=await read(page)
      assert.equal(pinched.src,initial.src)
      assert(Math.abs(pinched.zoom-beforePan.zoom)<.02,'One remaining contact changed zoom')
      assert(Math.abs(pinched.x-beforePan.x)>1||Math.abs(pinched.y-beforePan.y)>1,'No pan during pinch-to-drag transition')
      assert.equal(requests.length,n,'Gesture requested an image')
      await page.screenshot({path:out+'/mobile-viewer-'+width+'-portrait.png'})
      // Pan cannot change slide while zoomed.
      await touch('touchStart',[[p.x+35,p.y,1]])
      await touch('touchMove',[[p.x-40,p.y-30,1]])
      await touch('touchEnd',[])
      await frame(page)
      assert.equal((await read(page)).src,initial.src)
      // Cancel prevents navigation and clears the gesture.
      await touch('touchStart',[[p.x,p.y,1]])
      await touch('touchCancel',[])
      await button(page,'Fit to Screen').click();await fitCheck(page)
      assert.equal((await read(page)).zoom,1)
      p=await center(page)
      await touch('touchStart',[[p.x+45,p.y,1]])
      await touch('touchMove',[[p.x-45,p.y,1]])
      await touch('touchEnd',[])
      await page.waitForFunction(src=>document.querySelector('.image-lightbox-viewport img').currentSrc!==src,initial.src)
      await ready(page);await fitCheck(page)
      const second=await read(page);assert.equal(second.zoom,1)
      // Double tap at a focal point, then reset.
      p=await center(page)
      const doubleTap=async()=>{for(let i=0;i<2;i++){await touch('touchStart',[[p.x,p.y,1]]);await touch('touchEnd',[])}}
      await doubleTap()
      await waitZoom(page,()=>Number(document.querySelector('.image-lightbox-viewport').dataset.zoom)>1.5)
      await doubleTap()
      await waitZoom(page,()=>Number(document.querySelector('.image-lightbox-viewport').dataset.zoom)===1)
      await button(page,'Zoom In').click();assert.equal((await read(page)).zoom,1.25)
      // Simulate rotation while open, preserving selected image and zoom.
      const requestCount=requests.length
      await page.setViewportSize({width:height,height:width})
      await page.waitForFunction(w=>window.innerWidth===w,height)
      await frame(page);await ready(page)
      const rotated=await read(page);assert.equal(rotated.src,second.src);assert.equal(rotated.zoom,1.25)
      assert.equal(requests.length,requestCount,'Rotation requested an image')
      await page.screenshot({path:out+'/mobile-viewer-'+width+'-landscape.png'})
      // API rejection and absence both provide internal expansion.
      await page.evaluate(()=>Object.defineProperty(HTMLElement.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.reject(new Error('Denied in fixture'))}))
      await button(page,'Fullscreen').click()
      await page.locator('.image-lightbox.is-expanded').waitFor()
      await button(page,'Exit Fullscreen').click()
      await page.evaluate(()=>Object.defineProperty(HTMLElement.prototype,'requestFullscreen',{configurable:true,value:undefined}))
      await button(page,'Fullscreen').click();await page.locator('.image-lightbox.is-expanded').waitFor()
      await button(page,'Exit Fullscreen').click()
      await page.keyboard.press('Escape');await page.locator('.image-lightbox').waitFor({state:'hidden'})
      assert(await opener.evaluate(el=>document.activeElement===el),'Focus was not restored')
      await button(page,'Open single diagram').click();await ready(page)
      assert.equal(await button(page,'Next Image').count(),0)
      await button(page,'Close').click()
      evidence.push({width,height,contacts:'CDP simultaneous touch',pinch:pinched,rotation:rotated,requestCount,passed:true})
      console.log('PASS mobile viewer '+width+': pinch, pan, swipe, cancel, double tap, fit, rotation, fullscreen fallbacks, focus')
    }finally{await context.close()}
  }
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'})
  const page=await context.newPage()
  try{
    await installFixture(page,true)
    await page.goto(base+'#/?portal=skip')
    await page.locator('main.portfolio-home').waitFor()
    await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
    await frame(page)
    const previous=await page.evaluate(()=>scrollY)
    assert(previous>100)
    await page.locator('a[href="#/workflow"]').first().evaluate(el=>el.click())
    await page.locator('main.workflow-page').waitFor()
    await page.waitForFunction(()=>scrollY<3)
    assert((await page.locator('.workflow-manual-links a').first().getAttribute('href')).includes('/blob/main/code/docs/'))
    const trigger=page.locator('.workflow-visual-image-button')
    await trigger.scrollIntoViewIfNeeded();await trigger.focus()
    const scroll=await page.evaluate(()=>scrollY)
    await trigger.click();await ready(page);await fitCheck(page)
    assert((await read(page)).src.endsWith('.png'))
    await button(page,'Zoom In').click();assert.equal((await read(page)).zoom,1.25)
    await page.keyboard.press('Escape');await page.locator('.image-lightbox').waitFor({state:'hidden'})
    assert(Math.abs(await page.evaluate(()=>scrollY)-scroll)<=2)
    assert(await trigger.evaluate(el=>document.activeElement===el))
    await page.goBack();await page.locator('main.portfolio-home').waitFor()
    await page.waitForFunction(y=>Math.abs(scrollY-y)<4,previous)
    evidence.push({width:1440,workflowTop:true,history:true,focus:true,passed:true})
    console.log('PASS desktop: Workflow top, original PNG, close scroll/focus, history')
  }finally{await context.close()}
  await writeFile(out+'/mobile-viewer.json',JSON.stringify(evidence,null,2))
  return evidence
}
