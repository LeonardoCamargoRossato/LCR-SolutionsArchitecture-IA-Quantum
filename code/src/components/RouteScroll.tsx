
import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/** Shared in-page navigation for the header and Hero actions. */
export function scrollToHomeSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

const positions=new Map<string,{x:number;y:number}>()
/** Router-level restoration, including lazy route mounts. Store positions by
 * history entry, not URL. Explicit section navigation overrides top reset.
 * The polling is bounded and stops on direct user interaction. */
export function RouteScroll(){
  const {key,pathname,search,hash,state}=useLocation()
  const entry=key+':'+pathname+search+hash
  const navigation=useNavigationType()
  useLayoutEffect(()=>{
    const previous=window.history.scrollRestoration
    window.history.scrollRestoration='manual'
    return()=>{window.history.scrollRestoration=previous}
  },[])
  useLayoutEffect(()=>{
    let frame=0,settled=false,active=true
    const start=performance.now()
    const saved=navigation==='POP'?positions.get(entry):undefined
    const section=state?.scrollSection||(hash?hash.slice(1):null)
    const remember=()=>{
      if(settled){
        positions.set(entry,{x:window.scrollX,y:window.scrollY})
        if(positions.size>100)positions.delete(positions.keys().next().value!)
      }
    }
    const finish=()=>{settled=true;cancelAnimationFrame(frame);remember()}
    const ready=()=>{
      const selector=pathname==='/'?'main.portfolio-home':pathname==='/workflow'?'main.workflow-page':
        pathname==='/test-component-lab'?'main.lcr-lab':pathname.startsWith('/projects/')?'main.case-story-page,main.not-found':'main:not(.loading-page)'
      const main=document.querySelector(selector)
      return main&&!main.closest('[inert]')
    }
    const restore=()=>{
      if(!active||settled)return
      const expired=performance.now()-start>8000
      if(ready()){
        if(section&&!saved){
          let id=section
          try{id=decodeURIComponent(section)}catch{/* literal ID */}
          const target=document.getElementById(id)
          if(target){
            const smooth=state?.smoothSectionScroll && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            target.scrollIntoView({block:'start',behavior:smooth?'smooth':'instant'});finish();return
          }
        }else{
          const desired=saved??{x:0,y:0}
          window.scrollTo({left:desired.x,top:desired.y,behavior:'instant'})
          if(Math.abs(window.scrollY-desired.y)<=2||expired){finish();return}
        }
      }
      if(expired){finish();return}
      frame=requestAnimationFrame(restore)
    }
    window.addEventListener('scroll',remember,{passive:true})
    window.addEventListener('wheel',finish,{passive:true})
    window.addEventListener('touchstart',finish,{passive:true})
    window.addEventListener('keydown',finish)
    // New pages must reset synchronously, not on a later frame that can
    // undo a visitor's scroll or the first demand-image intersection.
    if(!saved&&!section){window.scrollTo({left:0,top:0,behavior:'instant'});finish()}
    else restore()
    return()=>{
      active=false
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',remember)
      window.removeEventListener('wheel',finish)
      window.removeEventListener('touchstart',finish)
      window.removeEventListener('keydown',finish)
    }
  },[entry,pathname,hash,state,navigation])
  return null
}
