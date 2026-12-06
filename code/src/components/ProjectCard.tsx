import { isSelectedWork } from '../data/selectedWork'
import { projectCompetencies } from '../data/projectCompetencies'
import { Link } from 'react-router-dom'
import type { Project } from '../domain/models/Project'
import { localizedProject, localizedProjectStatus } from '../i18n/content'
import { useI18n } from '../i18n/I18nProvider'
import { SafeImage } from './SafeImage'
import { animeFinderAssetPaths, animeFinderScreenshots } from '../data/animeFinderGallery'
import { useAnimeFinderAssetsReady } from '../hooks/useAnimeFinderAssetsReady'
import { Database, PanelsTopLeft } from 'lucide-react'

type ProjectCardVariant = 'primary' | 'compact'

type Props = {
  project: Project
  variant?: ProjectCardVariant
  reveal?: 'left' | 'right'
  revealDelay?: number
}

export function ProjectCard({ project, variant = 'primary', reveal, revealDelay = 0 }: Props) {
  const { locale, t } = useI18n()
  const current = localizedProject(project, locale)
  const localSelected = isSelectedWork(current)
  const animeFinderAssetsReady = useAnimeFinderAssetsReady(!localSelected && current.slug === 'animefinder')
  const description = (current.description ?? '').replace(/<[^>]*>/g, ' ')
  const competencies = projectCompetencies[current.slug]?.[locale] ?? projectCompetencies[current.slug]?.['en-US'] ?? []
  const originalCover = current.coverImage?.cardUrl || current.coverImage?.url
  const image = !localSelected && current.slug === 'animefinder' && animeFinderAssetsReady
    ? animeFinderAssetPaths(animeFinderScreenshots[0].id).webp
    : originalCover
  const category = `${current.category} ${current.slug}`.toLowerCase()
  const accent = /academic|acadêm|scientific|científica|quantum|telemetry|ce235|cities/.test(category)
    ? 'science'
    : /ai|ia|knowledge|hamlet/.test(category) ? 'ai' : 'software'
  const ctaLabel = t('viewCase')
  const cardClassName = `project-card project-card-${variant} ${current.featured ? 'project-card-featured-accent' : ''}`

  const content = (
    <>
      <div className="project-image-wrap">
        {current.badge && <span className="project-badge">{current.badge}</span>}
        {image ? (
          <SafeImage
            className="project-image"
            src={image}
            fallbackSrc={!localSelected && current.slug === 'animefinder' ? originalCover : undefined}
            previewSrc={current.coverImage?.previewUrl}
            alt={locale === 'pt-BR' ? `Capa do projeto ${current.title}` : `${current.title} project cover`}
            fallbackLabel={current.title || (locale === 'pt-BR' ? 'Imagem indisponível' : 'Project image unavailable')}
            loading="lazy"
            sizes={variant === 'compact' ? '(max-width: 680px) 100vw, 32vw' : '(max-width: 900px) 100vw, 45vw'}
          />
        ) : (
          <div
            className="project-image-placeholder"
            role="img"
            aria-label={locale === 'pt-BR' ? `Identidade gráfica de ${current.title}, não é captura do produto` : `${current.title} visual identity, not a product screenshot`}
          >
            {current.slug === 'lcr-researchhub' || current.slug === 'lcr-portfolio' ? (
              <div className={`project-identity-mark project-identity-${current.slug}`}>
                {current.slug === 'lcr-researchhub' ? <Database size={36} aria-hidden="true" /> : <PanelsTopLeft size={36} aria-hidden="true" />}
                <strong>{current.title}</strong>
                <span>{locale === 'pt-BR' ? 'Identidade gráfica · não é captura do produto' : 'Visual identity · not a product screenshot'}</span>
              </div>
            ) : current.slug === 'quantum-education-apps' ? (
              <div className="project-image-placeholder-content">
                <span className="project-image-placeholder-icon" aria-hidden="true">⚛</span>
                <strong>{current.title ?? 'Quantum Computing Educational Apps'}</strong>
              </div>
            ) : (
              <span>{(current.title ?? 'Project').slice(0, 1).toUpperCase()}</span>
            )}
          </div>
        )}
      </div>

      <div className="project-content">
        <div className="project-meta-row">
          <span className="project-category">{current.category ?? ''}</span>
          <span className="project-status">
            {localizedProjectStatus(current.status, locale)}
          </span>
        </div>

        <h3>{current.title ?? ''}</h3>
        {current.subtitle && <p className="project-subtitle">{current.subtitle}</p>}
        <p className="project-description">{description}</p>

        <div className="project-footer-row">
          <div className="tech-list">
            {competencies.map((competency) => (
              <span key={competency}>{competency}</span>
            ))}
          </div>
          <span className="view-link">{ctaLabel} ↗</span>
        </div>
      </div>
    </>
  )

  return (
    <Link
      to={`/projects/${current.slug}`}
      className={cardClassName}
      data-accent={accent}
      data-reveal={reveal}
      style={reveal ? { '--reveal-delay': `${revealDelay}ms` } as React.CSSProperties : undefined}
      aria-label={`${ctaLabel}: ${current.title ?? ''}`}
    >
      {content}
    </Link>
  )
}
