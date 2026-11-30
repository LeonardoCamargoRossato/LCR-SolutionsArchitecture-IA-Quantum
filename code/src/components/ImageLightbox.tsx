
import { resolvePublicAsset, resolveAssetFallback } from '../assets/public/resolvePublicAsset'
import { ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, Scan, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n/I18nProvider'
import { useImageGestures } from './image-viewer/useImageGestures'
import './image-viewer/image-viewer.css'

export type ImageLightboxItem = { src: string; alt: string; downloadName?: string; fallbackSrc?: string }
type Props = { items: ImageLightboxItem[]; index: number | null; onClose: () => void; onChange?: (index: number) => void; allowDownload?: boolean; details?: ReactNode; ariaLabel?: string }

/** Existing portfolio API; standalone viewer is also used by the isolated Lab. */
export function ImageLightbox(props: Props) {
  const {locale}=useI18n()
  return <StandaloneImageLightbox {...props} locale={locale}/>
}
export function StandaloneImageLightbox({index,items,...props}:Props & {locale:'pt-BR'|'en-US'}) {
  const entry=index===null?undefined:items[index]
  if(!entry||index===null)return null
  return <OpenViewer {...props} items={items} index={index} current={{...entry,src:resolvePublicAsset(entry.src,'full'),fallbackSrc:resolveAssetFallback(entry.src,entry.fallbackSrc,'full')}}/>
}
type OpenProps=Omit<Props,'index'> & {index:number; current:ImageLightboxItem;locale:'pt-BR'|'en-US'}
function OpenViewer({items,index,current,onClose,onChange,allowDownload=false,details,ariaLabel,locale}:OpenProps) {
  const pt=locale==='pt-BR'
  const modalRef=useRef<HTMLDivElement>(null)
  const closeRef=useRef<HTMLButtonElement>(null)
  const callbacks=useRef({onClose,onChange,index,count:items.length})
  callbacks.current={onClose,onChange,index,count:items.length}
  const [expanded,setExpanded]=useState(false)
  const hasNavigation=items.length>1&&Boolean(onChange)
  const go=(direction:number)=>{
    const c=callbacks.current
    if(c.count>1)c.onChange?.((c.index+direction+c.count)%c.count)
  }
  useLayoutEffect(()=>{
    const focus=document.activeElement as HTMLElement|null
    const scroll={x:window.scrollX,y:window.scrollY}
    const overflow=document.body.style.overflow
    const modal=modalRef.current
    document.body.style.overflow='hidden'
    // Portal prevents transformed ancestors from clipping the fixed dialog.
    // Inert the app root (not the portal), protecting keyboard and AT access.
    const root=document.getElementById('root')
    const wasInert=root?.inert??false
    if(root)root.inert=true
    closeRef.current?.focus({preventScroll:true})
    const key=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){
        event.preventDefault();callbacks.current.onClose();return
      }
      if(event.key==='Tab'&&modal){
        const controls=[...modal.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],[tabindex="0"]')].filter(el=>el.getClientRects().length)
        const first=controls[0],last=controls.at(-1)
        if(event.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){event.preventDefault();last?.focus()}
        else if(!event.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){event.preventDefault();first?.focus()}
      }
    }
    const fs=()=>{if(!document.fullscreenElement)setExpanded(false)}
    document.addEventListener('keydown',key)
    document.addEventListener('fullscreenchange',fs)
    return ()=>{
      document.removeEventListener('keydown',key)
      document.removeEventListener('fullscreenchange',fs)
      if(modal&&document.fullscreenElement===modal)void document.exitFullscreen?.().catch(()=>{})
      if(root)root.inert=wasInert
      document.body.style.overflow=overflow
      if(focus?.isConnected)focus.focus({preventScroll:true})
      window.scrollTo({left:scroll.x,top:scroll.y,behavior:'instant'})
    }
  },[])
  useLayoutEffect(()=>{
    if(!modalRef.current?.contains(document.activeElement))closeRef.current?.focus({preventScroll:true})
  },[index])
  const fullscreen=async()=>{
    if(expanded||document.fullscreenElement===modalRef.current){
      setExpanded(false)
      if(document.fullscreenElement===modalRef.current)try{await document.exitFullscreen()}catch{/* internal fallback */}
      return
    }
    setExpanded(true)
    try{if(modalRef.current?.requestFullscreen)await modalRef.current.requestFullscreen()}catch{/* expanded internal mode is already active */}
  }
  return createPortal(<div className={'image-lightbox-backdrop'+(expanded?' is-expanded':'')}
    onMouseDown={e=>{if(e.target===e.currentTarget&&!document.fullscreenElement)onClose()}}>
    <div ref={modalRef} className={'image-lightbox'+(details?' has-details':'')+(expanded?' is-expanded':'')} role="dialog" aria-modal="true"
      aria-label={ariaLabel??(pt?'Visualizador de imagens':'Image viewer')}>
      <ViewerSlide key={index+':'+current.src} current={current} index={index} count={items.length} hasNavigation={hasNavigation}
        go={go} pt={pt} allowDownload={allowDownload} details={details} expanded={expanded} fullscreen={fullscreen} onClose={onClose} closeRef={closeRef}/>
    </div>
  </div>,document.body)
}
function ViewerSlide({current,index,count,hasNavigation,go,pt,allowDownload,details,expanded,fullscreen,onClose,closeRef}:{
  current:ImageLightboxItem;index:number;count:number;hasNavigation:boolean;go:(direction:number)=>void;pt:boolean;allowDownload:boolean;
  details?:ReactNode;expanded:boolean;fullscreen:()=>Promise<void>;onClose:()=>void;closeRef:React.RefObject<HTMLButtonElement|null>
}) {
  const g=useImageGestures(direction=>{if(hasNavigation)go(direction)})
  const [showFallback,setShowFallback]=useState(false)
  const [failed,setFailed]=useState(false)
  const zoom=g.view.zoom
  useLayoutEffect(()=>{
    const key=(event:KeyboardEvent)=>{
      if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey)return
      if(event.key==='+'||event.key==='='){event.preventDefault();g.zoomBy(.25)}
      else if(event.key==='-'){event.preventDefault();g.zoomBy(-.25)}
      else if(event.key==='0'){event.preventDefault();g.reset()}
      else if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
        if(zoom>1.001&&(event.shiftKey||!hasNavigation)){event.preventDefault();g.panBy(event.key==='ArrowLeft'?50:-50,0)}
        else if(hasNavigation){event.preventDefault();go(event.key==='ArrowLeft'?-1:1)}
      }else if(zoom>1.001&&(event.key==='ArrowUp'||event.key==='ArrowDown')){event.preventDefault();g.panBy(0,event.key==='ArrowUp'?50:-50)}
    }
    document.addEventListener('keydown',key)
    return()=>document.removeEventListener('keydown',key)
  },[g,zoom,hasNavigation,go])
  const download = async () => {
    const filename = current.downloadName || current.alt || 'image'
    let chosenUrl = current.src
    try {
      let response = await fetch(chosenUrl)
      if (!response.ok && current.fallbackSrc) {
        // Existing legacy gallery items remain viewable while variants settle.
        chosenUrl = current.fallbackSrc
        response = await fetch(chosenUrl)
      }
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()
      const objectUrl = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = objectUrl
      const fallbackExtension = chosenUrl.split(/[?#]/)[0].split('.').pop()?.toLowerCase() || 'jpg'
      anchor.download = (chosenUrl === current.src
        ? filename
        : filename.replace(/\.[^.]+$/, '') + '.' + fallbackExtension
      ).replace(/[^a-zA-Z0-9._-]+/g, '-')
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(objectUrl)
    } catch {
      window.open(chosenUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return <>
    <div className="image-lightbox-toolbar">
      <div className="image-lightbox-counter" aria-live="polite">{hasNavigation?index+1+' / '+count:''}</div>
      <div className="image-lightbox-actions">
        <button type="button" onClick={()=>g.zoomBy(-.25)} disabled={zoom<=1} aria-label={pt?'Diminuir zoom':'Zoom Out'}><ZoomOut size={18}/></button>
        <span>{Math.round(zoom*100)}%</span>
        <button type="button" onClick={()=>g.zoomBy(.25)} disabled={!g.bounds||zoom>=g.bounds.maxZoom} aria-label={pt?'Aumentar zoom':'Zoom In'}><ZoomIn size={18}/></button>
        <button type="button" onClick={g.reset} aria-label={pt?'Ajustar à tela':'Fit to Screen'}><Scan size={18}/></button>
        {allowDownload&&<button type="button" onClick={()=>void download()} aria-label={pt?'Baixar imagem':'Download'}><Download size={18}/></button>}
        <button type="button" onClick={()=>void fullscreen()} aria-label={expanded?(pt?'Sair da tela cheia':'Exit Fullscreen'):(pt?'Tela cheia':'Fullscreen')} aria-pressed={expanded}>{expanded?<Minimize2 size={18}/>:<Maximize2 size={18}/>}</button>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={pt?'Fechar':'Close'}><X size={19}/></button>
      </div>
    </div>
    <div className={'image-lightbox-body'+(hasNavigation?'':' no-navigation')+(details?' has-details':'')}>
      {hasNavigation&&<button type="button" className="image-lightbox-nav image-lightbox-prev" onClick={()=>go(-1)} aria-label={pt?'Imagem anterior':'Previous Image'}><ChevronLeft size={22}/></button>}
      <div ref={g.viewportRef} className={'image-lightbox-viewport'+(zoom>1.001?' is-pannable':'')+(g.dragging?' is-dragging':'')}
        data-zoom={zoom} data-pan-x={g.view.x} data-pan-y={g.view.y} {...g.handlers}>
        <img ref={g.imageRef} src={showFallback&&current.fallbackSrc?current.fallbackSrc:current.src} alt={current.alt} draggable={false}
          onLoad={g.measure} onError={()=>{if(current.fallbackSrc&&!showFallback)setShowFallback(true);else setFailed(true)}}
          style={g.bounds?{width:g.bounds.image.width,height:g.bounds.image.height,transform:'translate('+g.view.x+'px,'+g.view.y+'px) scale('+zoom+')'}:undefined}/>
        {failed&&<span className="image-lightbox-error" role="status">{pt?'Imagem indisponível':'Image unavailable'}</span>}
      </div>
      {hasNavigation&&<button type="button" className="image-lightbox-nav image-lightbox-next" onClick={()=>go(1)} aria-label={pt?'Próxima imagem':'Next Image'}><ChevronRight size={22}/></button>}
      {details&&<div className="image-lightbox-details">{details}</div>}
    </div>
  </>
}
