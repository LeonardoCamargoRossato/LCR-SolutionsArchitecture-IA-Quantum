import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { ImageLightbox } from './ImageLightbox'
import { Link } from 'react-router-dom'
import { SafeImage } from './SafeImage'
import { useI18n } from '../i18n/I18nProvider'
import { resourcesForExperience } from '../data/experienceResources'
import { experiencePath, type ProfessionalExperience } from '../data/professionalExperiences'
import { externalLinks } from '../config/externalLinks'
import './ExperienceDetails.css'

export function Availability() {
  const { locale } = useI18n()
  const pt = locale === 'pt-BR'
  return <div className="experience-availability">
    <strong className="experience-ongoing">{pt ? 'Disponível para oportunidades profissionais' : 'Open to professional opportunities'}</strong>
    <div className="experience-availability-options">
      <span><strong>{pt ? '40h/semana' : '40h/week'}</strong> — {pt ? 'Período integral' : 'Full-time'}</span>
      <span><strong>{pt ? '20h/semana' : '20h/week'}</strong> — {pt ? 'Meio período' : 'Part-time'}</span>
    </div>
  </div>
}

export function ExperienceMeta({ item }: { item: ProfessionalExperience }) {
  const { locale } = useI18n()
  return <span className="experience-meta">
    {item.affiliation && <span>{item.affiliation}</span>}
    <span>{item.period}{item.duration ? ' · ' + item.duration : ''}</span>
    {item.ongoing && <span className="experience-ongoing">{locale === 'pt-BR' ? 'Em andamento' : 'Ongoing'}</span>}
    {item.commitment && <span>{item.commitment}</span>}
    {item.coursework && <span>{item.coursework}</span>}
  </span>
}

export function ExperienceDetails({ item, full = false }: { item: ProfessionalExperience; full?: boolean }) {
  const { locale } = useI18n()
  const pt = locale === 'pt-BR'
  const [openImage, setOpenImage] = useState<number | null>(null)
  const resources = resourcesForExperience(item, locale)
  const fullLabel = pt ? 'Ver experiência completa' : 'View Full Experience'
  const related = full ? item.related : item.id === 'pronext' ? item.related.slice(0,1) : item.related
  const gallery = related.filter(project => project.fullImage)
  return <>
    <div className="experience-details-top">
      <div className="experience-institution">
        {item.logo && <SafeImage src={item.logo} alt={item.institution} className="experience-institution-logo" />}
        <span>{item.organizationUrl ? <a href={item.organizationUrl} target="_blank" rel="noopener noreferrer">{item.institution} <ExternalLink size={13} aria-hidden="true"/></a> : item.institution}</span>
      </div>
      {!full && <Link className="experience-full-button" to={experiencePath(item.id)}>{fullLabel} <ArrowUpRight size={16} aria-hidden="true"/></Link>}
    </div>
    {full ? <h1>{item.title}</h1> : <h3>{item.title}</h3>}
    <ExperienceMeta item={item} />
    <p className="experience-panel-description">{full ? item.description : item.summary ?? item.description}</p>
    {!!item.skills.length && <div className="experience-featured-skills">
      <strong>{pt ? 'Competências documentadas' : 'Documented competencies'}</strong>
      <div>{item.skills.slice(0,5).map(skill => <span key={skill}>{skill}</span>)}</div>
    </div>}
    {!!related.length && <section className="experience-related">
      <h2>{pt ? 'Projetos Relacionados' : 'Related Projects'}</h2>
      <div className={`experience-related-grid${full ? " experience-related-rows" : ""}`}>{related.map(project => {
        const body = <>
          {project.image && (full && project.fullImage ?
            <button type="button" className="experience-media-open" aria-label={(pt ? 'Ampliar imagem: ' : 'Enlarge image: ') + project.title} onClick={() => setOpenImage(gallery.indexOf(project))}>
              <SafeImage src={project.image} alt={project.title} className="experience-related-image" loading="lazy"/>
              <span className="experience-media-expand"><Maximize2 size={17} aria-hidden="true"/></span>
            </button> : <SafeImage src={project.image} alt={project.title} className="experience-related-image" loading="lazy"/> )}
          <div className="experience-related-copy">
            {project.private && <small>{pt ? 'Plataforma privada' : 'Private Platform'}</small>}
            <strong>{project.title}</strong><p>{project.description}</p>
            {full && project.publicUrl && <a className="button button-secondary" href={project.publicUrl} target="_blank" rel="noopener noreferrer">{pt ? "Conhecer o projeto" : "Explore project"} <ExternalLink size={14} aria-hidden="true"/></a>}
            {project.illustrative && <small className="experience-illustrative">{pt ? 'Exemplo ilustrativo — dados fictícios, sem dados de clientes.' : 'Illustrative example — synthetic data, no client data.'}</small>}
          </div>
        </>
        return full ? <article className="experience-related-card" key={project.title}>{body}</article> :
          <Link className="experience-related-card" key={project.title} to={experiencePath(item.id)}>{body}<ArrowUpRight className="experience-related-arrow" size={18} aria-hidden="true"/></Link>
      })}</div>
    </section>}
    {full && openImage !== null && <ImageLightbox items={gallery.map(project => ({src: project.fullImage!, alt: project.title, downloadName: project.fullImage!.split('/').at(-1)}))} index={openImage} onClose={() => setOpenImage(null)} onChange={setOpenImage} allowDownload details={<p>{gallery[openImage]?.description}</p>} />}
    {(full || resources.length > 0) && <div className="experience-panel-resources">
      {resources.map(({url,label}) => <a className="button button-secondary" key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={14} aria-hidden="true"/></a>)}
      {full && <a className="button button-secondary" href={externalLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink size={14} aria-hidden="true"/></a>}
    </div>}
  </>
}
