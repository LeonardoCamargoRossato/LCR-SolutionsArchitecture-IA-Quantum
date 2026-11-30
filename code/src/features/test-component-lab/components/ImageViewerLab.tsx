
import { useState } from 'react'
import { StandaloneImageLightbox, type ImageLightboxItem } from '../../../components/ImageLightbox'
import { getLocalAboutGallery } from '../../../data/aboutGallery'
import { workflowDiagrams } from '../../../data/workflowResources'

const photos=getLocalAboutGallery()
const selected=[photos.find(p=>p.photoNumber===9)!,photos.find(p=>p.photoNumber===11)!]
const images=selected.map(p=>({src:p.media.full,alt:p.titleEn??'Photo',downloadName:'about-'+p.photoNumber+'.png'}))
const diagram=workflowDiagrams[0]
const diagramItem={src:import.meta.env.BASE_URL+'workflow/'+diagram.originalName,alt:diagram.title.en,downloadName:diagram.originalName}
export function ImageViewerLab(){
  const [items,setItems]=useState<ImageLightboxItem[]>([])
  const [index,setIndex]=useState<number|null>(null)
  const open=(next:ImageLightboxItem[],at=0)=>{setItems(next);setIndex(at)}
  return <section className="lcr-lab-panel" data-testid="image-viewer-lab">
    <h2>Universal Image Viewer</h2>
    <p>Use two fingers to zoom, drag the magnified image, swipe at fit, double tap, and rotate your phone. The same viewer serves the portfolio.</p>
    <div className="lcr-lab-component-switch">
      <button type="button" onClick={()=>open([...images,diagramItem])}>Open sample gallery</button>
      <button type="button" onClick={()=>open([diagramItem])}>Open single diagram</button>
    </div>
    <StandaloneImageLightbox locale="en-US" items={items} index={index} onClose={()=>setIndex(null)} onChange={setIndex} allowDownload/>
  </section>
}
