/** Pinned main comparison, separate from the immutable historical benchmark.
 * Exact public CMS rows obtained by an authorized read-only export. All media
 * served by loopback from inventoried originals. No external requests. */
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {chromium} from './Browser.mjs'
import {approvedMainPerformance} from './ApprovedMainPerformance.mjs'
import {mobileImageViewerTests} from './MobileImageViewer.test.mjs'
const prefix='/LCR-SolutionsArchitecture-IA-Quantum/'
const fixture=JSON.parse(await readFile('tests/isolation/ApprovedMainFixture.json','utf8'))
const inventory=JSON.parse(await readFile('docs/assets/supabase-public-assets-inventory.json','utf8'))
const out='test-results/isolation/approved-main'
const main=process.env.LCR_BEFORE
assert.equal(execFileSync('git',['-C',main,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),fixture.mainSha)
const assets=new Map(inventory.assets.filter(x=>x.github_path).map(x=>[x.supabase_path,x.github_path.replace(/^code\//,'')]))
const targets=[{name:'main',cwd:main,port:5191,offline:false},{name:'candidate',cwd:process.cwd(),port:5192,offline:false},{name:'offline',cwd:process.cwd(),port:5192,offline:true}]
// Independently reproduce the actual historical deploy (run 45625400834,
// build job 139248305552): Pillow 13.0.0, quality=92, method=6,
// 1,793,986-byte PNG -> 249,148-byte WebP. Do NOT substitute the
// candidate's different, smaller version as the historical reference.
const diagram='workflow/LCR_Workflow_Agentes_Papeis_Funcoes'
const historicalPng=await readFile(join(main,'public',diagram+'.png'))
assert.equal(historicalPng.length,1793986)
assert.deepEqual(historicalPng,await readFile('public/'+diagram+'.png'),'Workflow diagram original differs from main')
const encoder='/tmp/lcr-visual-pillow/bin/python'
const historicalWebp=join(main,'dist',diagram+'.webp')
execFileSync(encoder,['-c','from PIL import Image; import PIL,sys; assert PIL.__version__=="13.0.0"; im=Image.open(sys.argv[1]); im.save(sys.argv[2], "WEBP", quality=92, method=6)',join(main,'public',diagram+'.png'),historicalWebp])
assert.equal((await readFile(historicalWebp)).length,249148,'Historical deploy derivative size does not match the recorded release')
const deliveredDiagram=await readFile('public/'+diagram+'.webp')
assert.deepEqual(deliveredDiagram,execFileSync('git',['show','94b308d75852e410f3e7a69a93147d8b6169be55:code/public/'+diagram+'.webp']),'Workflow derivative changed since evidence')
const diagramQuality=JSON.parse(execFileSync(encoder,['-c',`
from PIL import Image,ImageChops,ImageStat
import hashlib,json,sys
source=Image.open(sys.argv[1]).convert("RGB")
rows=[]
for path in sys.argv[2:]:
    image=Image.open(path).convert("RGB")
    assert image.size==source.size
    stat=ImageStat.Stat(ImageChops.difference(source,image))
    rows.append(dict(path=path,dimensions=list(image.size),meanAbsoluteRGB=sum(stat.mean)/3,rmsRGB=(sum(x*x for x in stat.rms)/3)**0.5,sha256=hashlib.sha256(open(path,"rb").read()).hexdigest()))
print(json.dumps(rows))
`,join(main,'public',diagram+'.png'),historicalWebp,'public/'+diagram+'.webp'],{encoding:'utf8'}))
 const servers=targets.slice(0,2).map(t=>spawn('npm',['run','preview','--','--host','127.0.0.1','--port',String(t.port),'--strictPort'],{cwd:t.cwd,stdio:'ignore',detached:true}))
const report={mainSha:fixture.mainSha,candidateSha:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),comparisons:[],differences:[],network:[],authorized:[fixture.authorizedTextCorrection],diagramQuality,diagramOriginalSha256:createHash('sha256').update(historicalPng).digest('hex')}
const routes=['','projects/foton-hub','projects/cities-comparing','projects/animefinder','projects/hamlet','projects/webseer','projects/metcompb-landing-page','projects/speaker-portfolio','projects/quantum-education-apps','projects/operational-excellence','projects/ce235-real-time-systems','projects/embedded-control-platform','workflow','about','admin','test-component-lab']
// The user-approved portfolio update intentionally changes the homepage,
// Foton ecosystem case, Cities Comparison case and experience editorial. Keep
// candidate/offline equality strict on these routes; only the comparison
// against the historical main snapshot permits this documented delta.
const authorizedEditorialRoutes=new Set(['','projects/foton-hub','projects/cities-comparing','about','projects/quantum-education-apps','projects/operational-excellence'])
report.authorized.push({change:'Portfolio editorial update approved in PR #60',routes:[...authorizedEditorialRoutes].filter(route=>route!=='projects/quantum-education-apps'),scope:'main-candidate text, cards, links, controls and pixels; candidate-offline remains exact'})
report.authorized.push({change:'Operational Excellence case and portfolio organization requested in PR #72',routes:['','projects/operational-excellence'],scope:'case content and intentionally reorganized home cards; candidate-offline remains exact'})
report.authorized.push({change:'Quantum Education & Games case expansion requested in PR #67',routes:['projects/quantum-education-apps'],scope:'Bilingual case text, content sections and outbound public-game/teleport links; candidate-offline remains exact'})
const normalized=v=>String(v??'').replace(/\s+/g,' ').trim()
const approvedMainText=(v,route)=>!route||route==='about'||route==='projects/animefinder'
  ? v.replaceAll(fixture.authorizedTextCorrection.from,fixture.authorizedTextCorrection.to) : v

// Calibrate only the two identified, already-approved format conversions.
// Run 45897178097 / artifact 15154439682: header portrait max RGB delta 2,
// larger portrait 18, MetCompB 24; mean delta among changed RGB channels
// respectively 0.563, 1.439, 0.863 (rounded upward to hundredths).
// Every pixel outside the exact source/geometry-paired image rectangles
// remains exact except the independently verified mobile Hero rasterization.
// The raw screenshot is retained; foreground and renderer identity are checked
// separately. No page-wide threshold or exclusion of content.
const profileStem='1792380122932-87ee4d65-cc32-4005-85d5-24fb6ed67957-fotoperfilLCR'
const calibration={
  'profile-header':{max:2,mean:0.57},
  'profile-about':{max:18,mean:1.45},
  'metcompb':{max:24,mean:0.87},
  // Artifact 15163895074: pinned same-source WebP derivatives; desktop
  // max 22 / mean 1.511264; mobile max 8 / mean 0.849538.
  'workflow-desktop':{max:22,mean:1.52},
  'workflow-mobile':{max:8,mean:0.85},
  // Artifact 15197666121: 95 pixels across TWO rounded controls, max 2.
  // The language-only subset has mean 0.531; the theme subset 0.451.
  'language-border':{max:2,mean:0.54,countMax:95},
  'theme-border':{max:2,mean:0.54,countMax:95},
  // 2859 pixels, max 38, mean 2.2831 in the reduced-motion decorative
  // Hero layer. Rounded limits are local, conditional on exact source,
  // foreground screenshot, dimensions and Canvas bitmap equality.
  'hero-static-raster':{max:40,mean:2.30,countMax:3000},
  // Main deploy 46495401454 / artifact 15413783798 and deploy reruns
  // 47137923295, 47140567855: same WebP, four 16px rounded portrait corners;
  // observed max 26, 196 pixels, mean 7.804422 (rounded upward to 8).
  // Only same-asset desktop dark Home online/offline, never a page tolerance.
  'profile-about-corner-raster':{max:26,mean:8,countMax:220}
}
const pairs=[
  {old:'assets/about/profile/'+profileStem+'.jpeg',next:'assets/about/profile/'+profileStem+'.webp'},
  {old:'projects/metcompb-landing-page.png',next:'projects/metcompb-landing-page.webp'}
]
for(const pair of pairs)for(const asset of [pair.old,pair.next]){
  const bytes=execFileSync('git',['show','ac774de8cbf3c21d6a9c26973cf055efc4421f7d:code/public/'+asset],{maxBuffer:16*1024*1024})
  assert.deepEqual(bytes,await readFile('public/'+asset),'Calibrated source asset changed: '+asset)
}
assert.deepEqual(await readFile(join(main,'public',pairs[1].old)),await readFile('public/'+pairs[1].old),'MetCompB original differs from pinned main')
// The reduced-motion renderer and approved static backdrop are unchanged.
for(const path of ['src/components/hero/InteractiveAiVisual.tsx','src/components/hero/HeroParticleWave.tsx','src/components/test-component-lab/particle-wave/ParticleWave.tsx','src/config/heroParticleWave.ts','src/components/hero/hero-visual.css','src/components/hero/hero-particle-wave-v13.css','public/assets/home/hero/lcr-hero-blue-code-v8-light-navy.svg']){
  assert.deepEqual(await readFile(join(main,path)),await readFile(path),'Hero raster source changed: '+path)
}
async function conversionRegions(page,route){
  return page.evaluate(({profileStem,route})=>{
    const rows=[...document.images].flatMap(img=>{
    const src=img.currentSrc||''
    let kind
    if(src.includes(profileStem+'.'))kind=img.getBoundingClientRect().width<=40?'profile-header':'profile-about'
    else if(/\/metcompb-landing-page\.(png|webp)$/.test(src))kind='metcompb'
    else if(route==='workflow'&&/\/LCR_Workflow_Agentes_Papeis_Funcoes\.webp$/.test(src))kind=innerWidth>500?'workflow-desktop':'workflow-mobile'
    if(!kind||!img.complete||!img.naturalWidth)return []
    const r=img.getBoundingClientRect()
    if(!r.width||!r.height)return []
    return [{kind,src,alt:img.alt,width:img.naturalWidth,height:img.naturalHeight,
      rect:[Math.floor(r.left+scrollX),Math.floor(r.top+scrollY),Math.ceil(r.right+scrollX),Math.ceil(r.bottom+scrollY)]}]
    })
    // This exception is for the exact approved local portrait, on desktop
    // dark Home only. Record source, intrinsic geometry, clip geometry and
    // computed paint; pairedRegions requires all evidence to match.
    if(!route&&innerWidth===1440&&document.documentElement.dataset.theme==='dark'&&document.documentElement.lang==='en-US'){
      const frame=document.querySelector('.home-about .profile-frame')
      const img=frame?.querySelector('img[data-testid="official-profile-photo"]')
      const src=img?.currentSrc
      if(img instanceof HTMLImageElement&&img.complete&&img.naturalWidth>0&&img.naturalHeight>0&&src&&
          new URL(src).pathname.endsWith('/assets/about/profile/'+profileStem+'.webp')){
        const r=frame.getBoundingClientRect(),ir=img.getBoundingClientRect(),f=getComputedStyle(frame),i=getComputedStyle(img)
        const radii=[f.borderTopLeftRadius,f.borderTopRightRadius,f.borderBottomRightRadius,f.borderBottomLeftRadius]
        const box=r=>[r.left+scrollX,r.top+scrollY,r.width,r.height]
        if(radii.every(v=>v==='16px')&&f.overflowX==='hidden'&&f.overflowY==='hidden'&&r.width===300&&r.height===375){
          rows.push({kind:'profile-about-corner-raster',src,alt:img.alt,width:img.naturalWidth,height:img.naturalHeight,
            rect:[Math.floor(r.left+scrollX),Math.floor(r.top+scrollY),Math.ceil(r.right+scrollX),Math.ceil(r.bottom+scrollY)],
            geometry:box(r),imageGeometry:box(ir),radius:16,
            paint:[...radii,f.border,f.borderTop,f.borderRight,f.borderBottom,f.borderLeft,f.backgroundColor,f.boxShadow,f.opacity,f.transform,f.overflowX,f.overflowY,
              i.objectFit,i.objectPosition,i.opacity,i.transform,i.filter,i.borderRadius,i.clipPath,frame.matches(':hover'),img.matches(':hover')],
            markup:frame.outerHTML})
        }
      }
    }
    // Both rounded controls were affected; only their outlines may differ.
    if(route==='projects/animefinder'&&innerWidth===1440){
      for(const [kind,selector] of [['language-border','.language-picker-trigger'],['theme-border','.theme-toggle']]){
        const el=document.querySelector(selector)
        if(el){const r=el.getBoundingClientRect(),s=getComputedStyle(el)
          rows.push({kind,rect:[Math.floor(r.left+scrollX)-1,Math.floor(r.top+scrollY)-1,Math.ceil(r.right+scrollX)+1,Math.ceil(r.bottom+scrollY)+1],
            geometry:[r.left+scrollX,r.top+scrollY,r.width,r.height],markup:el.outerHTML,paint:[s.borderColor,s.borderWidth,s.borderRadius,s.backgroundColor,s.color,s.font,s.boxShadow,s.outline,el.matches(':hover'),el.matches(':focus'),el.matches(':focus-visible')]})}
      }
    }
    return rows
  },{profileStem,route})
}
function pairedRegions(left,right,exactAssets=false){
  const rows=[]
  for(const a of left){
    const expected=a.kind==='metcompb'?pairs[1]:a.kind.startsWith('workflow-')?{old:diagram+'.webp',next:diagram+'.webp'}:pairs[0]
    const b=right.find(b=>b.kind===a.kind&&b.alt===a.alt&&JSON.stringify(b.rect)===JSON.stringify(a.rect))
    if(a.kind==='profile-about-corner-raster'){
      // Never extend the existing historical JPEG/WebP conversion policy.
      if(exactAssets&&b&&JSON.stringify(a)===JSON.stringify(b))rows.unshift({...a,...calibration[a.kind]})
      continue
    }
    if(['language-border','theme-border','hero-static-raster'].includes(a.kind)){
      if(b&&JSON.stringify(a)===JSON.stringify(b))rows.push({...a,...calibration[a.kind]})
      continue
    }
    if(exactAssets)continue
    // Main portrait URL is the original CMS JPEG; exact asset stem required.
    if(!b||!a.src.endsWith(expected.old.split('/').at(-1))||!b.src.endsWith(expected.next.split('/').at(-1)))continue
    assert.equal(a.width*b.height,b.width*a.height,'Image conversion changed aspect ratio')
    // A one-device-pixel fringe is required for the rounded portrait's
    // rasterized edge (artifact 15163895074, 24/21 pixels outside DOM bounds).
    const rect=a.kind.startsWith('profile-')?a.rect.map((n,i)=>n+(i<2?-1:1)):a.rect
    rows.push({kind:a.kind,rect,source:a.src,delivery:b.src,...calibration[a.kind]})
  }
  return rows
}
async function comparePixels(page,left,right,label,regions=[]){
  const buffers=await Promise.all([left,right].map(name=>readFile(out+'/'+name+'.png')))
  const result=await page.evaluate(async ({a,b,regions})=>{
    const decode=async src=>{const image=new Image();image.src='data:image/png;base64,'+src;await image.decode();return image}
    const [first,second]=await Promise.all([decode(a),decode(b)])
    const width=Math.max(first.naturalWidth,second.naturalWidth),height=Math.max(first.naturalHeight,second.naturalHeight)
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    const pixels=image=>{ctx.clearRect(0,0,width,height);ctx.drawImage(image,0,0);return ctx.getImageData(0,0,width,height)}
    const x=pixels(first),y=pixels(second),diff=ctx.createImageData(width,height)
    let changedPixels=0,absoluteError=0,maxChannelDelta=0,unapprovedPixels=0
    const measurements=regions.map(r=>({...r,changedPixels:0,rgbError:0,maxChannelDelta:0}))
    function contains(r,px,py){
      if(!(px>=r.rect[0]&&px<r.rect[2]&&py>=r.rect[1]&&py<r.rect[3]))return false
      if(r.kind==='profile-about-corner-raster'){
        const [left,top,w,h]=r.geometry,rad=r.radius
        const dx=Math.min(px+.5-left,left+w-px-.5),dy=Math.min(py+.5-top,top+h-py-.5)
        // Strictly the four corner squares and 2px arc fringe, not straight
        // borders or image interior. No allowance outside the frame.
        return dx>=0&&dy>=0&&dx<rad&&dy<rad&&Math.abs(Math.hypot(rad-dx,rad-dy)-rad)<=2
      }
      if(!['language-border','theme-border'].includes(r.kind))return true
      const [left,top,w,h]=r.geometry,rad=Math.min(w,h)/2
      const qx=Math.abs(px+0.5-left-w/2)-(w/2-rad),qy=Math.abs(py+0.5-top-h/2)-(h/2-rad)
      const distance=Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rad
      return Math.abs(distance)<=2
    }
    const approved=(region,delta,alphaEqual)=>Boolean(region&&delta<=region.max&&alphaEqual)
    // Negative controls exercise the SAME pixel policy on every run.
    const test={kind:'theme-border',rect:[-1,-1,35,35],geometry:[0,0,34,34],max:2}
    if(!contains(test,17,0)||contains(test,17,17)||contains(test,60,60)||!approved(test,2,true)||approved(test,3,true)||approved(test,1,false)||approved(undefined,1,true))throw Error('Visual policy negative control failed')
    const portrait={kind:'profile-about-corner-raster',rect:[130,5832,430,6207],geometry:[130,5832,300,375],radius:16,max:13}
    if(!contains(portrait,142,5832)||!contains(portrait,417,6206)||contains(portrait,280,5832)||
      contains(portrait,145,5847)||contains(portrait,129,5832)||contains(portrait,130,5832)||
      !approved(portrait,13,true)||approved(portrait,14,true)||approved(portrait,1,false))throw Error('Portrait corner policy negative control failed')
    for(let i=0;i<x.data.length;i+=4){
      let changed=false,pixelDelta=0,rgbError=0
      for(let j=0;j<4;j++){const d=Math.abs(x.data[i+j]-y.data[i+j]);absoluteError+=d;maxChannelDelta=Math.max(maxChannelDelta,d);pixelDelta=Math.max(pixelDelta,d);changed||=d!==0;if(j<3)rgbError+=d}
      if(changed){
        changedPixels++
        const px=(i/4)%width,py=Math.floor(i/4/width)
        const region=measurements.find(r=>contains(r,px,py))
        if(region){region.changedPixels++;region.rgbError+=rgbError;region.maxChannelDelta=Math.max(region.maxChannelDelta,pixelDelta)}
        if(!approved(region,pixelDelta,x.data[i+3]===y.data[i+3]))unapprovedPixels++
        diff.data[i]=255;diff.data[i+1]=0;diff.data[i+2]=0
      }
      else{const gray=Math.round((x.data[i]+x.data[i+1]+x.data[i+2])/6+100);diff.data[i]=gray;diff.data[i+1]=gray;diff.data[i+2]=gray}
      diff.data[i+3]=255
    }
    ctx.putImageData(diff,0,0)
    return {width,height,first:[first.naturalWidth,first.naturalHeight],second:[second.naturalWidth,second.naturalHeight],
      changedPixels,changedRatio:changedPixels/(width*height),meanChannelDelta:absoluteError/(width*height*4),maxChannelDelta,
      unapprovedPixels,regions:measurements.map(r=>({...r,meanChangedRgbDelta:r.changedPixels?r.rgbError/(3*r.changedPixels):0})),
      difference:canvas.toDataURL('image/png').split(',')[1]}
  },{a:buffers[0].toString('base64'),b:buffers[1].toString('base64'),regions})
  const {difference,...metrics}=result
  const filename=label+'-difference.png'
  await writeFile(out+'/'+filename,Buffer.from(difference,'base64'))
  return {...metrics,artifact:filename,match:visualMatch(metrics)}
}

function visualMatch(metrics){
  return metrics.unapprovedPixels===0&&metrics.regions.every(r=>r.maxChannelDelta<=r.max&&r.meanChangedRgbDelta<=r.mean&&(r.countMax===undefined||r.changedPixels<=r.countMax))&&metrics.regions.filter(r=>['language-border','theme-border'].includes(r.kind)).reduce((sum,r)=>sum+r.changedPixels,0)<=95&&JSON.stringify(metrics.first)===JSON.stringify(metrics.second)
}
// Negative controls for missing/shifted content, excessive error and count.
const control={unapprovedPixels:0,regions:[{kind:'hero-static-raster',max:40,mean:2.3,countMax:3000,maxChannelDelta:38,meanChangedRgbDelta:2.283,changedPixels:2859}],first:[390,14368],second:[390,14368]}
assert(visualMatch(control))
assert(!visualMatch({...control,unapprovedPixels:1}))
assert(!visualMatch({...control,second:[390,14367]}))
for(const changed of [{maxChannelDelta:41},{meanChangedRgbDelta:2.31},{changedPixels:3001}])assert(!visualMatch({...control,regions:[{...control.regions[0],...changed}]}))
const synthetic={kind:'hero-static-raster',rect:[0,0,390,844],bitmap:'same',foreground:'same',geometry:[0,0,390,844]}
assert.equal(pairedRegions([synthetic],[synthetic],true).length,1)
for(const changed of [{bitmap:'missing'},{foreground:'changed text or control'},{rect:[1,0,390,844]}])assert.equal(pairedRegions([synthetic],[{...synthetic,...changed}],true).length,0)
const portraitControl={kind:'profile-about-corner-raster',rect:[130,5832,430,6207],geometry:[130,5832,300,375],radius:16,src:'same.webp',paint:['16px'],markup:'same',width:100,height:125}
assert.equal(pairedRegions([portraitControl],[portraitControl],true).length,1)
assert.equal(pairedRegions([portraitControl],[portraitControl],false).length,0)
for(const change of [{src:'other.webp'},{paint:['17px']},{width:101},{markup:'changed'},{geometry:[131,5832,300,375]}])assert.equal(pairedRegions([portraitControl],[{...portraitControl,...change}],true).length,0)
const portraitMetrics={...control,first:[1440,7971],second:[1440,7971],regions:[{...calibration['profile-about-corner-raster'],maxChannelDelta:13,meanChangedRgbDelta:2.974807,changedPixels:172}]}
assert(visualMatch(portraitMetrics))
for(const change of [{maxChannelDelta:27},{meanChangedRgbDelta:8.1},{changedPixels:221}])assert(!visualMatch({...portraitMetrics,regions:[{...portraitMetrics.regions[0],...change}]}))
console.log('PASS visual comparison negative controls: outside area, control interior, alpha, channel, mean, count, dimensions, bitmap and foreground identity; exact portrait corner policy')

// Admit only actually visible image elements; do not assign src or preload
// clipped thumbnails. Test every visible image's natural dimensions.
async function scanVisibleImages(page){
  const images=[]
  const visible=()=>{
    const found=[]
    for(const img of document.images){
      let r=img.getBoundingClientRect(),left=Math.max(0,r.left),top=Math.max(0,r.top),
        right=Math.min(innerWidth,r.right),bottom=Math.min(innerHeight,r.bottom)
      for(let el=img;el&&right>left&&bottom>top;el=el.parentElement){
        const s=getComputedStyle(el)
        if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse'||el.hidden||el.inert||(el!==img&&Number(s.opacity)===0)){right=left;break}
        if(el!==img&&el!==document.body&&el!==document.documentElement){
          const b=el.getBoundingClientRect()
          if(/hidden|clip|auto|scroll/.test(s.overflowX)){left=Math.max(left,b.left+el.clientLeft);right=Math.min(right,b.left+el.clientLeft+el.clientWidth)}
          if(/hidden|clip|auto|scroll/.test(s.overflowY)){top=Math.max(top,b.top+el.clientTop);bottom=Math.min(bottom,b.top+el.clientTop+el.clientHeight)}
        }
      }
      if(right>left&&bottom>top)found.push({url:img.currentSrc||img.getAttribute('src')||'',alt:img.alt,
        loaded:img.complete&&img.naturalWidth>0&&img.naturalHeight>0,width:img.naturalWidth,height:img.naturalHeight})
    }
    return found
  }
  // Use one full-viewport stride, no blind image prefetch.
  const extent=await page.evaluate(()=>({height:document.documentElement.scrollHeight,viewport:innerHeight}))
  for(let y=0;y<extent.height;y+=extent.viewport){
    await page.evaluate(top=>window.scrollTo({top,behavior:'instant'}),y)
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    // Wait for image admission, then re-sample with the same clipping rules.
    let current=await page.evaluate(visible)
    for(let tries=0;current.some(x=>!x.loaded)&&tries<40;tries++){
      await page.waitForTimeout(100);current=await page.evaluate(visible)
    }
    images.push({scrollY:y,images:current})
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
  return images
}
async function installFixture(page,offline){
  await page.route('http://127.0.0.1:54321/rest/v1/**',async route=>{
    if(offline)return route.abort('failed')
    const req=route.request(),url=new URL(req.url()),table=url.pathname.split('/').pop()
    if(req.method()!=='GET')return route.fulfill({status:403,contentType:'application/json',json:{message:'Read-only audit fixture'}})
    let rows=fixture.tables[table]??[]
    for(const [k,v] of url.searchParams)if(v.startsWith('eq.'))rows=rows.filter(x=>String(x[k])===v.slice(3))
    const order=url.searchParams.get('order');if(order)rows=[...rows].sort((a,b)=>Number(a[order.split('.')[0]]??0)-Number(b[order.split('.')[0]]??0))
    const single=req.headers()['accept']?.includes('vnd.pgrst.object+json')
    await route.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-range':rows.length?'0-'+(rows.length-1)+'/'+rows.length:'*/0'},contentType:'application/json',json:single?rows[0]??null:rows})
  })
  await page.route('http://127.0.0.1:54321/storage/v1/**',async route=>{
    if(offline)return route.abort('failed')
    const key=decodeURIComponent(new URL(route.request().url()).pathname.split('/portfolio-media/')[1]??'')
    const path=assets.get(key)
    if(!path)return route.fulfill({status:404,body:'Uninventoried reference'})
    const data=await readFile(path),ext=path.split('.').at(-1)
    await route.fulfill({status:200,contentType:ext==='pdf'?'application/pdf':ext==='svg'?'image/svg+xml':'image/'+(ext==='jpg'||ext==='jpeg'?'jpeg':ext),body:data})
  })
}
async function collect(browser,t,route,viewport,locale,theme){
 const ctx=await browser.newContext({viewport,reducedMotion:'reduce',deviceScaleFactor:1,locale,timezoneId:'UTC',colorScheme:theme,isMobile:viewport.width<500,hasTouch:viewport.width<500})
 const page=await ctx.newPage(),network=[],errors=[]
 page.on('request',r=>{if(r.url().includes('/rest/v1/')||r.url().includes('/storage/v1/'))network.push(r.url())})
 page.on('response',r=>{if(r.status()>=400&&r.request().resourceType()==='image')errors.push({url:r.url(),status:r.status()})})
 page.on('requestfailed',r=>{if(r.resourceType()==='image')errors.push({url:r.url(),error:r.failure()?.errorText})})
 await ctx.addInitScript(({locale,theme,staticHero})=>{
   localStorage.setItem('portfolio-locale',locale);localStorage.setItem('portfolio-theme',theme)
   // Use synchronous Canvas rasterization for every reduced-motion screenshot.
   // screenshot harness; performance and normal animation tests are unchanged.
   if(staticHero){const get=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(type,options){
       if(type==='2d'&&this.closest('.hero-v13-particle-wave'))return get.call(this,type,{...options,desynchronized:false,willReadFrequently:true})
       return get.call(this,type,options)
     }
   }
 },{locale,theme,staticHero:!route})
 await installFixture(page,t.offline)
 const url='http://127.0.0.1:'+t.port+prefix+'#/'+route+(route?'':'?portal=skip')
 try{
   await page.goto(url)
   if(route.startsWith('projects/')){
     await page.locator('.case-story-hero').waitFor({timeout:30000})
     if(route==='projects/cities-comparing'){
       const caseText=await page.locator('.case-story-hero').innerText()
       assert(!/SQL|PostgreSQL|CRUD/.test(caseText),'Cities Comparison must not claim SQL or database use')
     }
     if(route==='projects/webseer'){
       const caseText=await page.locator('.case-story-hero').innerText()
       assert(!/\bRAG\b|embedding|generative AI/i.test(caseText),'WebSeer must not claim unverified AI retrieval capabilities')
     }
     // Wait for the main CMS refresh and its separate institution request;
     // offline candidate still writes its local content and projects cache.
     await page.waitForFunction(()=>localStorage.getItem('lcr-site-content-v2')&&localStorage.getItem('lcr-projects-v2'))
     if(route.endsWith('animefinder'))await page.waitForFunction(()=>document.querySelector('.case-hero-carousel-count')?.textContent?.trim()==='1 / 16')
   }else if(!route||route==='about'){
     await page.locator('.selected-grid').waitFor({timeout:30000})
     await page.waitForFunction(()=>localStorage.getItem('lcr-site-content-v2')&&localStorage.getItem('lcr-projects-v2')&&document.querySelectorAll('.about-gallery-card').length===10)
   }else {
     await page.locator('main:not(.loading-page)').waitFor({timeout:30000})
     if(route==='admin')await page.getByText('This area is restricted.').waitFor({timeout:30000})
   }
   // DOM settles after asynchronous locale/fixture data. No external calls.
   await page.waitForTimeout(300)
   await page.evaluate(()=>document.fonts.ready.then(()=>true))
   const state=await page.evaluate(()=>{
     const clean=v=>v?.replace(/\s+/g,' ').trim()??''
     const parts=[...document.querySelectorAll('header,main,footer')].map(el=>({tag:el.tagName,text:clean(el.innerText)}))
     const links=[...document.querySelectorAll('header a,main a,footer a')].map(el=>({text:clean(el.innerText),href:el.getAttribute('href')}))
     const cards=[...document.querySelectorAll('.selected-grid .project-card,.more-projects-grid .project-card')].map(el=>({title:clean(el.querySelector('h3')?.innerText),href:el.getAttribute('href')}))
     const imageCount=document.querySelectorAll('.case-hero-carousel-dots button').length|| (document.querySelector('.case-story-cover')?1:0)
     const sections=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(el=>({tag:el.tagName,text:clean(el.innerText)}))
     const controls=[...document.querySelectorAll('header button,main button,footer button')].filter(el=>el.getClientRects().length).map(el=>({text:clean(el.innerText),label:el.getAttribute('aria-label'),role:el.getAttribute('role'),disabled:el.disabled}))
     return {parts,links,cards,sections,controls,imageCount,galleryCount:document.querySelectorAll('.about-gallery-card').length,lang:document.documentElement.lang,theme:document.documentElement.dataset.theme,width:document.documentElement.scrollWidth,viewport:innerWidth,title:document.title}
   })
   if(!route&&t.name!=='main'){
     const initial=await page.evaluate(()=>({
       selected:document.querySelectorAll('.selected-grid .project-card').length,
       additional:document.querySelectorAll('.more-projects-grid .project-card').length,
       tags:[...document.querySelectorAll('.selected-grid .project-card,.more-projects-grid .project-card')].map(card=>card.querySelectorAll('.tech-list span').length),
       button:document.querySelector('.additional-work-toggle')?.innerText.trim(),
       initiallyMountedImages:document.querySelectorAll('.more-projects-grid .project-card img').length
     }))
     assert.equal(initial.selected,3,'Selected Work must contain three cards')
     assert.equal(initial.additional,7,'Seven additional cards must be visible initially')
     assert(initial.tags.every(count=>count===3),'Every initially visible card must have exactly three competency tags')
     assert(initial.button==='Read more'||initial.button==='Ver mais','Localized Read more control is missing')
     const moreButton=page.locator('.additional-work-toggle')
     await moreButton.click()
     await page.waitForFunction(()=>document.querySelectorAll('.more-projects-grid .project-card').length===10)
     assert.equal(await moreButton.innerText(),locale==='pt-BR'?'Ver menos':'Show less')
     const expanded=await page.locator('.selected-grid .project-card,.more-projects-grid .project-card').evaluateAll(cards=>cards.map(card=>card.querySelectorAll('.tech-list span').length))
     assert(expanded.every(count=>count===3),'Every expanded card must have exactly three competency tags')
     await moreButton.click()
     await page.waitForFunction(()=>document.querySelectorAll('.more-projects-grid .project-card').length===7)
     assert.equal(await moreButton.innerText(),locale==='pt-BR'?'Ver mais':'Read more')
     assert.equal(await page.locator('.more-projects-grid .project-card img').count(),initial.initiallyMountedImages,'Collapsed project images must be unmounted')
   }
   assert(state.width<=state.viewport+2,'Horizontal overflow '+route)
   if(route.startsWith('projects/')&&await page.locator('.case-story-cover img').count()){
     await page.locator('.case-story-cover').scrollIntoViewIfNeeded()
     await page.waitForFunction(()=>{const im=document.querySelector('.case-story-cover img');return im?.complete&&im.naturalWidth>0})
   }
   if(!route||route==='about'){
     // Verify gallery and card images are actually admitted as sections become visible.
     for(const card of await page.locator('.selected-grid .project-card,.more-projects-grid .project-card,.about-gallery-card').all()){
       await card.scrollIntoViewIfNeeded()
       const im=card.locator('img.progressive-image-main')
       await im.waitFor({state:'visible'})
       await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await im.elementHandle())
     }
     await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
   }
   // Record the initial carousel geometry and screenshot independently of
   // the subsequent equal interaction sequence; do not hide timing differences.
   if(route.startsWith('projects/')&&await page.locator('.case-hero-thumbnails').count()){
     const initialRail=await page.locator('.case-hero-thumbnails').evaluate(rail=>{
       const active=rail.querySelector('button.is-active')
       const r=rail.getBoundingClientRect(),a=active?.getBoundingClientRect()
       return {scrollLeft:rail.scrollLeft,width:rail.clientWidth,centerOffset:a?a.left+a.width/2-r.left-r.width/2:null}
     })
     const initialName=[t.name,route.replaceAll('/','-'),viewport.width,locale,theme,'initial-rail'].join('-')
     await page.screenshot({path:out+'/'+initialName+'.png',animations:'disabled',caret:'hide',fullPage:true})
     report.initialRails??=[];report.initialRails.push({route,locale,theme,target:t.name,...initialRail,screenshot:initialName+'.png'})
   }
   // Exercise the same real thumbnail navigation after content hydration.
   // The first-slide rail can have different initial offsets when CMS data
   // arrives asynchronously; both renderings must settle to the same state.
   if(route.startsWith('projects/')&&await page.locator('.case-hero-carousel-dots button').count()>1){
     const dots=page.locator('.case-hero-carousel-dots button')
     for(const index of [1,0]){
       await dots.nth(index).click()
       await page.locator('.case-story-cover').scrollIntoViewIfNeeded()
       await page.waitForFunction(expected=>{
         const active=document.querySelector('.case-hero-carousel-dots button.is-active')
         const all=[...document.querySelectorAll('.case-hero-carousel-dots button')]
         const img=document.querySelector('.case-story-cover img')
         return all.indexOf(active)===expected&&img?.complete&&img?.naturalWidth>0
       },index)
       await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
     }
   }
   const name=[t.name,route.replaceAll('/','-')||'home',viewport.width,locale,theme].join('-')
   const imageSamples=await scanVisibleImages(page)
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
   await page.screenshot({path:out+'/'+name+'.png',animations:'disabled',caret:'hide',fullPage:true})
   let comparisonScreenshot=name
   // Preserve the unmodified main screenshot above. A separate screenshot
   // applies only the already-authorized exact English editorial replacement,
   // to distinguish layout regressions from the approved wording change.
   if(t.name==='main'&&locale==='en-US'&&(!route||route==='about'||route==='projects/animefinder')){
     const changed=await page.evaluate(({from,to})=>{
       const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
       let n,count=0
       while(n=walker.nextNode())if(n.data.includes(from)){n.data=n.data.replaceAll(from,to);count++}
       return count
     },fixture.authorizedTextCorrection)
     if(changed){
       comparisonScreenshot=name+'-approved-text'
       await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
       await page.screenshot({path:out+'/'+comparisonScreenshot+'.png',animations:'disabled',caret:'hide',fullPage:true})
     }
   }
   const regions=await conversionRegions(page,route)
   if(!route){
     const hero=page.getByTestId('interactive-ai-visual')
     const canvas=hero.locator('.hero-v13-particle-wave canvas')
     await canvas.waitFor({state:'visible'})
     await page.waitForFunction(()=>{const c=document.querySelector('.hero-v13-particle-wave canvas');return c?.dataset.ready==='true'&&c.dataset.motion==='reduced'})
     const layer=await hero.evaluate(el=>{
       const wave=el.querySelector('.hero-v13-particle-wave canvas'),back=el.querySelector('[data-testid="hero-v6-blue-code"]')
       const root=el.getBoundingClientRect(),c=wave.getBoundingClientRect(),svg=back.getBoundingClientRect()
       const box=r=>[r.left+scrollX,r.top+scrollY,r.width,r.height]
       const bitmap=wave.toDataURL('image/png')
       return {kind:'hero-static-raster',rect:[Math.floor(Math.max(root.left,Math.min(c.left,svg.left))+scrollX),Math.floor(Math.max(root.top,Math.min(c.top,svg.top))+scrollY),Math.ceil(Math.min(root.right,Math.max(c.right,svg.right))+scrollX),Math.ceil(Math.min(root.bottom,Math.max(c.bottom,svg.bottom))+scrollY)],geometry:[box(root),box(c),box(svg),wave.width,wave.height],bitmap,source:new URL(back.currentSrc).pathname,phase:el.dataset.phase,playing:el.dataset.playing,reduced:el.dataset.reduced,motion:wave.dataset.motion,particles:wave.dataset.effectiveParticles,opacity:getComputedStyle(wave.parentElement).opacity}
     })
     assert.equal(layer.phase,'neural');assert.equal(layer.playing,'false');assert.equal(layer.reduced,'true');assert.equal(layer.motion,'reduced');assert(layer.bitmap.length>1000,'Missing Hero canvas')
     // Raw full-page screenshots remain untouched. Capture a SECOND, exact
     // foreground-only proof so no changed text, graph or control can be
     // attributed to decorative compositing. Screenshot style is temporary.
     const foreground=await hero.screenshot({animations:'disabled',caret:'hide',style:'.hero-v5-background,.hero-v13-particle-wave{visibility:hidden!important}'})
     await writeFile(out+'/'+name+'-hero-foreground.png',foreground)
     layer.bitmap=createHash('sha256').update(layer.bitmap).digest('hex')
     layer.foreground=createHash('sha256').update(foreground).digest('hex')
     regions.push(layer)
     report.heroRaster??=[];report.heroRaster.push({name,...layer})
   }
   report.network.push({name,network,errors,imageSamples})
   assert.deepEqual(errors,[],'Image HTTP/request errors: '+name)
   assert(imageSamples.every(sample=>sample.images.every(img=>img.loaded)),'Visible image missing natural dimensions: '+name)
   if(t.name!=='main'&&route.startsWith('projects/'))assert(!network.some(u=>/\/rest\/v1\/(projects|more_projects|project_institutions)|\/storage\/v1\//.test(u)),'Public case accessed legacy project backend')
   return {...state,screenshot:name,comparisonScreenshot,regions}
 }finally{await page.unrouteAll({behavior:'wait'});await ctx.close()}
}
let browser
try{
 await mkdir(out,{recursive:true})
 for(const t of targets.slice(0,2))for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:'+t.port+prefix)).ok)break}catch{}if(i===99)throw Error('Preview unavailable '+t.name);await new Promise(r=>setTimeout(r,250))}
 browser=await chromium.launch({headless:true,args:['--no-sandbox']})
 try{report.mobileViewer=await mobileImageViewerTests(browser,'http://127.0.0.1:5192'+prefix,out,installFixture)}
 catch(e){report.differences.push({field:'mobile-image-viewer',error:String(e),stack:e.stack})}
 try{await approvedMainPerformance(browser,targets.slice(0,2),prefix,out,report.mainSha,report.candidateSha)}
 catch(e){report.differences.push({field:'approved-main-performance',error:String(e)})}
 for(const [viewport,locale,theme] of [[{width:1440,height:900},'en-US','dark'],[{width:390,height:844},'pt-BR','light']]){
   for(const route of routes){
     const rows=[]
     for(const t of targets){
       try{rows.push(await collect(browser,t,route,viewport,locale,theme))}
       catch(e){report.differences.push({route,locale,theme,target:t.name,error:String(e)});rows.push(null)}
     }
     if(rows.some(x=>!x))continue
     const [a,b,c]=rows
     const fields=['parts','links','cards','sections','controls','imageCount','galleryCount','lang','theme','title']
     const diffs=[]
     for(const field of fields){
       // Only the explicitly approved AnimeFinder phrase is normalized.
       const value=x=>normalized(JSON.stringify(x[field]))
       const historical=approvedMainText(value(a),route)
       // Owner-authorized exact correction of the original Markdown link.
       const expected=route==='workflow'&&field==='links'?historical.replace('/blob/main/docs/LCR_AGENT_ORCHESTRATION.md','/blob/main/code/docs/LCR_AGENT_ORCHESTRATION.md'):historical
       if(expected!==value(b)&&!authorizedEditorialRoutes.has(route))diffs.push({field,comparison:'main-candidate',main:a[field],candidate:b[field]})
       if(value(b)!==value(c))diffs.push({field,comparison:'candidate-offline',candidate:b[field],offline:c[field]})
     }
     const visualPage=await browser.newPage()
     try{
       for(const [left,right,comparison] of [[a,b,'main-candidate'],[b,c,'candidate-offline']]){
         const label=[route.replaceAll('/','-')||'home',viewport.width,locale,theme,comparison].join('-')
         const regions=pairedRegions(left.regions,right.regions,comparison!=='main-candidate')
         if(left.screenshot!==left.comparisonScreenshot){
           const raw=await comparePixels(visualPage,left.screenshot,right.screenshot,label+'-raw',regions)
           report.rawVisual??=[];report.rawVisual.push({route,locale,theme,comparison,...raw})
         }
         const visual=await comparePixels(visualPage,left.comparisonScreenshot,right.screenshot,label,regions)
         report.visual??=[]
         report.visual.push({route,viewport,locale,theme,comparison,...visual})
         if(!visual.match&&!(comparison==='main-candidate'&&authorizedEditorialRoutes.has(route)))diffs.push({field:'pixels',comparison,...visual})
       }
     }finally{await visualPage.context().close()}
     report.comparisons.push({route,locale,theme,match:diffs.length===0})
     if(diffs.length)report.differences.push({route,locale,theme,diffs})
   }
 }
}finally{
 if(browser)await browser.close()
 for(const s of servers)try{process.kill(-s.pid,'SIGTERM')}catch{}
 await writeFile(out+'/comparison.json',JSON.stringify(report,null,2))
}
assert.deepEqual(report.differences,[],'Unresolved main/candidate or offline editorial divergence; see artifact')
console.log('PASS approved-main comparison',report.comparisons.length,'route/device/locale/theme comparisons')
