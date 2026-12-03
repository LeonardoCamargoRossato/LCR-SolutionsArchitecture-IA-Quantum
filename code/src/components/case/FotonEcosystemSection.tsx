import { Building2, Database, Globe2, Workflow, ExternalLink, LockKeyhole, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fotonEcosystemContent } from '../../data/fotonEcosystem'
import { useI18n } from '../../i18n/I18nProvider'

const iconById = { hub: Building2, website: Globe2, researchhub: Database, researchflow: Workflow } as const

export function FotonEcosystemSection() {
  const { locale } = useI18n()
  const copy = fotonEcosystemContent[locale]

  return (
    <section className="case-ecosystem-section" aria-labelledby="foton-ecosystem-heading">
      <div className="case-ecosystem-heading">
        <div className="eyebrow">{copy.label}</div>
        <h2 id="foton-ecosystem-heading">{locale === 'pt-BR' ? 'Quatro produtos, um ecossistema institucional' : 'Four products, one institutional ecosystem'}</h2>
        <p>{copy.intro}</p>
      </div>
      <div className="case-ecosystem-grid">
        {copy.components.map((component) => {
          const Icon = iconById[component.id as keyof typeof iconById]
          return (
            <article className="case-ecosystem-card" key={component.id}>
              <div className={`case-ecosystem-identity case-ecosystem-identity-${component.id}`} role="img" aria-label={`${component.name} — ${copy.identityLabel}`}>
                <Icon size={30} aria-hidden="true" />
                <span>{copy.identityLabel}</span>
              </div>
              <div className="case-ecosystem-card-body">
                <div className="case-ecosystem-meta">
                  <span>{component.type}</span>
                  {component.private && <span className="case-ecosystem-private"><LockKeyhole size={13} />{locale === 'pt-BR' ? 'Plataforma privada' : 'Private platform'}</span>}
                </div>
                <h3>{component.name}</h3>
                <p>{component.problem}</p>
                <strong className="case-ecosystem-list-label">{locale === 'pt-BR' ? 'O que oferece' : 'What it provides'}</strong>
                <ul>{component.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <strong className="case-ecosystem-list-label">{locale === 'pt-BR' ? 'Tecnologias' : 'Technologies'}</strong>
                <div className="tech-list">{component.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="case-ecosystem-links">
                  {component.publicUrl && <a href={component.publicUrl} target="_blank" rel="noopener noreferrer">{locale === 'pt-BR' ? 'Abrir site público' : 'Open public site'} <ExternalLink size={14} /></a>}
                  {component.repositoryUrl && <a href={component.repositoryUrl} target="_blank" rel="noopener noreferrer"><Github size={14} /> GitHub <ExternalLink size={14} /></a>}
                  {component.internalCase && <Link to={`/projects/${component.internalCase}`}>{locale === 'pt-BR' ? 'Estudo de caso' : 'Case study'} <ExternalLink size={14} /></Link>}
                  {component.private && <span>{locale === 'pt-BR' ? 'Acesso restrito à organização' : 'Organization-only access'}</span>}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
