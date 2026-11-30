
import { useCallback, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { constrain, distance, fit, fittedView, midpoint, reframe, swipeDirection, zoomAt, type Geometry, type Point, type View } from './geometry'

const center = {x:0,y:0}
type Contact = { point: Point; start: Point; time: number; type: string }
/** One controller per open slide. No network, document-level touch interception
 * or browser orientation lock. Keep refs current across simultaneous events. */
export function useImageGestures(onSwipe: (direction: -1 | 1) => void) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const geometry = useRef<Geometry | null>(null)
  const viewRef = useRef<View>(fittedView())
  const [view,setView] = useState<View>(viewRef.current)
  const [bounds,setBounds] = useState<Geometry | null>(null)
  const [dragging,setDragging] = useState(false)
  const contacts = useRef(new Map<number,Contact>())
  const multi = useRef(false)
  const lastPointerType=useRef('mouse')
  const tap = useRef<{point:Point;time:number}|null>(null)
  const swipe = useRef(onSwipe)
  swipe.current=onSwipe
  const commit=useCallback((next:View)=>{
    viewRef.current=next
    setView(next)
  },[])
  const cancel=useCallback(()=>{
    const el=viewportRef.current
    const ids=[...contacts.current.keys()]
    contacts.current.clear()
    multi.current=false
    tap.current=null
    setDragging(false)
    for(const id of ids)if(el?.hasPointerCapture(id))el.releasePointerCapture(id)
  },[])
  const measure=useCallback(()=>{
    const el=viewportRef.current,img=imageRef.current
    if(!el||!img||!img.naturalWidth||!img.naturalHeight||!el.clientWidth||!el.clientHeight)return
    const next=fit({width:el.clientWidth,height:el.clientHeight},{width:img.naturalWidth,height:img.naturalHeight})
    const prev=geometry.current
    if(prev&&prev.viewport.width===next.viewport.width&&prev.viewport.height===next.viewport.height&&prev.image.width===next.image.width&&prev.image.height===next.image.height)return
    cancel()
    geometry.current=next
    setBounds(next)
    commit(prev?reframe(viewRef.current,prev,next):fittedView())
  },[cancel,commit])
  useLayoutEffect(()=>{
    const el=viewportRef.current
    if(!el)return
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null
    observer?.observe(el)
    window.addEventListener('resize',measure)
    window.visualViewport?.addEventListener('resize',measure)
    const wheel=(event:WheelEvent)=>{
      if(event.ctrlKey||!geometry.current)return // preserve browser zoom shortcut
      event.preventDefault()
      const rect=el.getBoundingClientRect()
      const p={x:event.clientX-rect.left-rect.width/2,y:event.clientY-rect.top-rect.height/2}
      const old=viewRef.current
      commit(zoomAt(old,old.zoom+(event.deltaY<0?.1:-.1),p,p,geometry.current))
    }
    el.addEventListener('wheel',wheel,{passive:false})
    measure()
    return ()=>{
      observer?.disconnect()
      window.removeEventListener('resize',measure)
      window.visualViewport?.removeEventListener('resize',measure)
      el.removeEventListener('wheel',wheel)
      // Releasing a captured pointer after clearing the map is harmless.
      for(const id of contacts.current.keys())if(el.hasPointerCapture(id))el.releasePointerCapture(id)
      contacts.current.clear()
    }
  },[measure,commit])
  const point=(event:PointerEvent<HTMLDivElement>):Point=>{
    const r=event.currentTarget.getBoundingClientRect()
    return {x:event.clientX-r.left-r.width/2,y:event.clientY-r.top-r.height/2}
  }
  const zoomBy=(delta:number,p:Point=center)=>{
    if(geometry.current)commit(zoomAt(viewRef.current,viewRef.current.zoom+delta,p,p,geometry.current))
  }
  const reset=()=>{cancel();commit(fittedView())}
  const toggle=(p:Point)=>{
    if(!geometry.current)return
    commit(viewRef.current.zoom>1.001?fittedView():zoomAt(viewRef.current,2.5,p,p,geometry.current))
  }
  const onPointerDown=(event:PointerEvent<HTMLDivElement>)=>{
    if(event.button!==0||!geometry.current)return
    lastPointerType.current=event.pointerType
    const p=point(event)
    if(!contacts.current.size)multi.current=false
    contacts.current.set(event.pointerId,{point:p,start:p,time:performance.now(),type:event.pointerType})
    if(contacts.current.size>1){multi.current=true;tap.current=null}
    setDragging(true)
    try{event.currentTarget.setPointerCapture(event.pointerId)}catch{/* detached pointer */}
  }
  const onPointerMove=(event:PointerEvent<HTMLDivElement>)=>{
    const contact=contacts.current.get(event.pointerId),g=geometry.current
    if(!contact||!g)return
    const entries=[...contacts.current.entries()]
    const next=point(event)
    const previous=contact.point
    if(entries.length===2){
      const a=entries[0],b=entries[1]
      const before=midpoint(a[1].point,b[1].point),d=distance(a[1].point,b[1].point)
      contact.point=next
      const after=midpoint(a[1].point,b[1].point),nd=distance(a[1].point,b[1].point)
      if(d>2&&nd>2)commit(zoomAt(viewRef.current,viewRef.current.zoom*nd/d,before,after,g))
    }else{
      contact.point=next
      if(entries.length===1&&viewRef.current.zoom>1.001)
        commit(constrain({...viewRef.current,x:viewRef.current.x+next.x-previous.x,y:viewRef.current.y+next.y-previous.y},g))
    }
  }
  const finish=(event:PointerEvent<HTMLDivElement>,cancelled:boolean)=>{
    const contact=contacts.current.get(event.pointerId)
    if(!contact)return
    const end=point(event),now=performance.now()
    contacts.current.delete(event.pointerId)
    if(cancelled){multi.current=true;tap.current=null}
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId)
    if(contacts.current.size)return
    setDragging(false)
    if(!cancelled&&!multi.current){
      const travel=distance(contact.start,end)
      if(viewRef.current.zoom<=1.001&&now-contact.time<1000){
        const direction=swipeDirection(contact.start,end)
        if(direction){tap.current=null;swipe.current(direction);return}
      }
      if(contact.type!=='mouse'&&travel<10&&now-contact.time<300){
        if(tap.current&&now-tap.current.time<320&&distance(tap.current.point,end)<28){tap.current=null;toggle(end)}
        else tap.current={point:end,time:now}
      }else tap.current=null
    }
  }
  const panBy=(x:number,y:number)=>{
    if(geometry.current)commit(constrain({...viewRef.current,x:viewRef.current.x+x,y:viewRef.current.y+y},geometry.current))
  }
  return {viewportRef,imageRef,view,bounds,dragging,measure,zoomBy,reset,panBy,
    handlers:{onPointerDown,onPointerMove,onPointerUp:(e:PointerEvent<HTMLDivElement>)=>finish(e,false),
      onPointerCancel:(e:PointerEvent<HTMLDivElement>)=>finish(e,true),onLostPointerCapture:(e:PointerEvent<HTMLDivElement>)=>finish(e,true),
      onDoubleClick:(e:React.MouseEvent<HTMLDivElement>)=>{if(lastPointerType.current==='mouse'&&!contacts.current.size){const r=e.currentTarget.getBoundingClientRect();toggle({x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2})}}}}
}
