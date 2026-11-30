
/** All coordinates are CSS pixels relative to the viewport center. */
export type Point = { x: number; y: number }
export type Size = { width: number; height: number }
export type Geometry = { viewport: Size; image: Size; maxZoom: number }
export type View = Point & { zoom: number }
export const fittedView = (): View => ({ x: 0, y: 0, zoom: 1 })
export const midpoint = (a: Point, b: Point): Point => ({ x: (a.x+b.x)/2, y: (a.y+b.y)/2 })
export const distance = (a: Point, b: Point) => Math.hypot(a.x-b.x,a.y-b.y)
export function fit(viewport: Size, natural: Size): Geometry {
  const ratio = Math.min(viewport.width/Math.max(1,natural.width),viewport.height/Math.max(1,natural.height))
  const image = { width: natural.width*ratio, height: natural.height*ratio }
  // Allow detailed inspection of diagrams at native resolution plus up to
  // twice that scale; cap GPU/compositor work on very large originals.
  return { viewport, image, maxZoom: Math.max(4,Math.min(12,2/Math.max(ratio,.001))) }
}
export function constrain(view: View, geometry: Geometry): View {
  const zoom = Math.max(1,Math.min(geometry.maxZoom,view.zoom))
  const x = Math.max(0,(geometry.image.width*zoom-geometry.viewport.width)/2)
  const y = Math.max(0,(geometry.image.height*zoom-geometry.viewport.height)/2)
  return { zoom, x: x === 0 ? 0 : Math.max(-x,Math.min(x,view.x)), y: y === 0 ? 0 : Math.max(-y,Math.min(y,view.y)) }
}
export function zoomAt(view: View, zoom: number, from: Point, to: Point, geometry: Geometry): View {
  const next = Math.max(1,Math.min(geometry.maxZoom,zoom))
  const ratio = next/view.zoom
  return constrain({ zoom: next, x: to.x-(from.x-view.x)*ratio, y: to.y-(from.y-view.y)*ratio },geometry)
}
export function reframe(view: View, previous: Geometry, next: Geometry): View {
  if(view.zoom<=1)return fittedView()
  // Keep the image point under the viewport center as dimensions change.
  return constrain({zoom:view.zoom,x:view.x*next.image.width/Math.max(1,previous.image.width),y:view.y*next.image.height/Math.max(1,previous.image.height)},next)
}
export function swipeDirection(start: Point, end: Point): -1 | 0 | 1 {
  const dx=end.x-start.x,dy=end.y-start.y
  return Math.abs(dx)>=48&&Math.abs(dx)>Math.abs(dy)*1.35 ? (dx<0?1:-1) : 0
}
