import type { Project, ProjectGalleryItem } from '../domain/models/Project'
import { getSelectedWork } from './selectedWork'
import { citiesComparingSeriesGallery } from './citiesComparingSeriesGallery'

/** The two case galleries are a curated, versioned presentation contract.
 * Main's public CMS rows (read-only export 2026-11-26) contain no extra
 * gallery entries for either project. Foton's approved cover is the sole
 * verified public image. Do not publish private platform screenshots.
 * AnimeFinder and all other projects are intentionally outside this adapter. */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
const abstractRoot = base + 'projects/cities-comparing/graphical-abstract'
const abstract: ProjectGalleryItem = {
  id: 'cities-comparing-graphical-abstract',
  image: {
    id: 'cities-comparing-graphical-abstract',
    url: abstractRoot + '-card.webp',
    path: abstractRoot + '-card.webp',
    name: 'Cities Comparison graphical abstract',
    mimeType: 'image/webp',
    category: 'Projects',
    altText: 'Graphical abstract for the Cities Comparison research platform',
    imageType: 'real-screenshot',
    previewUrl: abstractRoot + '-preview.webp',
    thumbnailUrl: abstractRoot + '-thumb.webp',
    cardUrl: abstractRoot + '-card.webp',
    fullUrl: abstractRoot + '-full.webp',
  },
  downloadName: 'cities-comparing-graphical-abstract.webp',
  caption: 'Graphical abstract',
  altText: 'Graphical abstract for the Cities Comparison research platform',
  cardUrl: abstractRoot + '-card.webp',
  thumbnailUrl: abstractRoot + '-thumb.webp',
  fullUrl: abstractRoot + '-full.webp',
  order: 1, sortOrder: 1, visible: true,
}

export const citiesComparingCaseGallery: readonly ProjectGalleryItem[] = [
  abstract, ...citiesComparingSeriesGallery,
]
const fotonAssetBase = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'projects/foton-ecosystem/'
const fotonScreenshotItems = [
  { id: 'instituto-foton-foundation', file: 'instituto-foton-foundation.webp', caption: 'Instituto Foton — foundation page', captionPt: 'Instituto Foton — página da fundação', altText: 'Instituto Foton foundation page', altTextPt: 'Página da fundação do Instituto Foton' },
  { id: 'instituto-foton-home', file: 'instituto-foton-home.webp', caption: 'Instituto Foton — homepage', captionPt: 'Instituto Foton — página inicial', altText: 'Instituto Foton public homepage', altTextPt: 'Página inicial pública do Instituto Foton' },
  { id: 'instituto-foton-quantum-manifesto', file: 'instituto-foton-quantum-manifesto.webp', caption: 'Instituto Foton — Quantum Manifesto', captionPt: 'Instituto Foton — Manifesto Quântico', altText: 'Instituto Foton Quantum Manifesto page', altTextPt: 'Página do Manifesto Quântico do Instituto Foton' },
  { id: 'lcr-researchhub-databases', file: 'lcr-researchhub-databases.webp', caption: 'LCR ResearchHub — database selection', captionPt: 'LCR ResearchHub — seleção de bases', altText: 'LCR ResearchHub database selection screen', altTextPt: 'Tela de seleção de bases do LCR ResearchHub' },
  { id: 'researchflow-foton-login', file: 'researchflow-foton-login.webp', caption: 'ResearchFlow Foton — sign-in', captionPt: 'ResearchFlow Foton — entrada', altText: 'ResearchFlow Foton sign-in screen', altTextPt: 'Tela de entrada do ResearchFlow Foton' },
] as const

export const fotonHubCaseGallery: readonly ProjectGalleryItem[] = fotonScreenshotItems.map((item, index) => {
  const imageUrl = fotonAssetBase + item.file
  return {
    id: item.id,
    image: { id: item.id, url: imageUrl, path: imageUrl, name: item.caption, mimeType: 'image/webp', category: 'Projects', altText: item.altText, imageType: 'real-screenshot' },
    caption: item.caption,
    captionPt: item.captionPt,
    altText: item.altText,
    altTextPt: item.altTextPt,
    previewUrl: imageUrl,
    thumbnailUrl: imageUrl,
    cardUrl: imageUrl,
    fullUrl: imageUrl,
    downloadName: item.file,
    imageClassification: 'real-screenshot',
    order: index + 1,
    sortOrder: index + 1,
    visible: true,
    placement: 'main',
    source: 'main',
  }
})

/** Cover is a separate slide in ProjectCarousel; never duplicate it in gallery.
 * The catalogue wins over every CMS/cache response for image presentation,
 * while the other case fields continue to follow their established contract.
 */
export function withLocalSelectedCaseGallery(project: Project): Project {
  const slug = project.slug === 'city-comparing' ? 'cities-comparing' : project.slug
  if (slug !== 'cities-comparing' && slug !== 'foton-hub') return project
  const card = getSelectedWork().find(item => item.slug === slug)
  if (!card?.coverImage) throw new Error('Missing approved selected case cover: ' + slug)
  return {
    ...project,
    slug,
    coverImage: {
      ...card.coverImage,
      altText: slug === 'cities-comparing'
        ? 'Graphical abstract for the Cities Comparison research platform'
        : card.coverImage.altText,
    },
    imageType: card.imageType,
    gallery: [...(slug === 'cities-comparing' ? citiesComparingCaseGallery : fotonHubCaseGallery)],
  }
}
