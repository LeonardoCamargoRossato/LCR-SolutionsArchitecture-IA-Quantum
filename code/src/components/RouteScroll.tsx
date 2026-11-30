
import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const positions=new Map<string,{x:number;y:number}>()
/** Router-level restoration, including lazy route mounts. Store positions by
 * history entry, not URL. Explicit section navigation overrides top reset.
 * The polling is bounded and stops on direct user interaction. */
export function RouteScroll(){
  const {key,pathname,hash,state}=useLocation()
  const navigation=useNavigationType()
  useLayoutEffect(()=>{
    const previous=window.history.scrollRestoration
    window.history.scrollRestoration='manual'
    return()=>{window.history.scrollRestoration=previous}
  },[])
  useLayoutEffect(()=>{
    let frame=0,settled=false,active=true
    const start=performance.now()
    const saved=navigation==='POP'?positions.get(key):undefined
    const section=state?.scrollSection||(hash?hash.slice(1):null)
    const remember=()=>{
      if(settled){
        positions.set(key,{x:window.scrollX,y:window.scrollY})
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
          if(target){target.scrollIntoView({block:'start',behavior:'instant'});finish();return}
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
    frame=requestAnimationFrame(restore)
    return()=>{
      active=false
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',remember)
      window.removeEventListener('wheel',finish)
      window.removeEventListener('touchstart',finish)
      window.removeEventListener('keydown',finish)
    }
  },[key,pathname,hash,state,navigation])
  return null
}
