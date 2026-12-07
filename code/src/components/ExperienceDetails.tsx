import { ArrowUpRight, ExternalLink, Maximize2, Briefcase, CalendarDays, ChevronDown, Bot, BookOpen, Layers, Instagram, Youtube, Calendar, Newspaper } from 'lucide-react'
import { useState } from 'react'
import { experienceEditorial } from '../data/experienceEditorial'
import { ImageLightbox } from './ImageLightbox'
import { Link } from 'react-router-dom'
import { SafeImage } from './SafeImage'
import { useI18n } from '../i18n/I18nProvider'
import { resourcesForExperience } from '../data/experienceResources'
import { experiencePath, experienceCompact, type ProfessionalExperience } from '../data/professionalExperiences'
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

export function ExperienceMeta({ item, compact = false }: { item: ProfessionalExperience; compact?: boolean }) {
  const { locale } = useI18n()
  return <span className="experience-meta">
    {item.affiliation && !(compact && item.id === 'foton-cto') && <span>{item.affiliation}</span>}
    {compact ? (item.duration && <span>{item.duration}</span>) : <span>{item.period}{item.duration ? ' · ' + item.duration : ''}</span>}
    {item.ongoing && <span className="experience-ongoing">{locale === 'pt-BR' ? 'Em andamento' : 'Ongoing'}</span>}
    {item.commitment && <span>{item.commitment}</span>}
    {item.coursework && <span>{item.coursework}</span>}
  </span>
}

export function ExperienceDetails({ item, full = false }: { item: ProfessionalExperience; full?: boolean }) {
  const { locale } = useI18n()
  const pt = locale === 'pt-BR'
  const [openImage, setOpenImage] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const editorial = experienceEditorial(item, locale)
  const compact = experienceCompact(item, locale)
  const details = item.description.split(/\n\s*\n/).map(line => line.replace(/^•\s*/, '')).filter(Boolean)
  const descriptionId = (full ? 'experience-full-description-' : 'experience-home-description-') + item.id
  const resources = resourcesForExperience(item, locale)
  const fullLabel = pt ? 'Ver experiência completa' : 'View Full Experience'
  const related = full ? item.related : item.id === 'pronext' ? item.related.slice(0,1) : item.id === 'quantum-leagues' ? item.related.slice(0,2) : item.related
  const gallery = related.filter(project => project.fullImage)
  return <>
    {full ? <>
      <header className="experience-editorial-heading">
        {item.organizationUrl ? <a className="experience-editorial-brand" href={item.organizationUrl} target="_blank" rel="noopener noreferrer" title={(pt ? 'Visitar ' : 'Visit ') + item.institution}>
          {item.logo ? <img src={item.logo} alt={item.institution} onError={event => { event.currentTarget.hidden = true }} width="180" height="60"/> : null}<strong>{item.institution}</strong>
          <ExternalLink size={18} aria-hidden="true"/>
        </a> : <div className="experience-editorial-brand">{item.logo ? <img src={item.logo} alt={item.institution} onError={event => { event.currentTarget.hidden = true }} width="180" height="60"/> : <strong>{item.institution}</strong>}</div>}
        <div className="experience-editorial-heading-copy">
          <h1><span>{editorial.heading}</span>{editorial.suffix}</h1>
          <p>{editorial.subtitle}</p>
        </div>
      </header>
      <div className="experience-editorial-meta">
        {item.affiliation && <span><Briefcase size={18} aria-hidden="true"/>{item.affiliation}</span>}
        <span><CalendarDays size={18} aria-hidden="true"/>{item.period}{item.duration ? ' · ' + item.duration : ''}</span>
        {item.ongoing && <span className="experience-ongoing">{pt ? 'Em andamento' : 'Ongoing'}</span>}
      </div>
      <div className={'experience-editorial-overview' + (editorial.context.length ? '' : ' is-single')}>
        <ul className="experience-editorial-bullets">{editorial.bullets.map(line => <li key={line}>{line}</li>)}</ul>
        {!!editorial.context.length && <aside className="experience-editorial-context" aria-label={pt ? 'Contexto da experiência' : 'Experience context'}>
          {editorial.context.map((entry,index) => { const Icon = item.id === 'pronext' && index === 0 ? Bot : index === 0 ? Layers : BookOpen; return <div key={entry.title}><Icon size={28} aria-hidden="true"/><div><strong>{entry.title}</strong><p>{entry.description}{entry.emphasis && <b>{entry.emphasis}</b>}</p></div></div> })}
        </aside>}
      </div>
      {!!item.skills.length && <div className="experience-featured-skills experience-editorial-skills"><strong>{pt ? 'Competências' : 'Competencies'}</strong><div>{item.skills.slice(0,5).map(skill => <span key={skill}>{skill}</span>)}</div></div>}
      {!!details.length && <>
        <div className="experience-editorial-read-more">
          <button type="button" aria-expanded={expanded} aria-controls={descriptionId} onClick={() => setExpanded(value => !value)}>{expanded ? (pt ? 'Ler menos' : 'Read less') : (pt ? 'Ler mais' : 'Read more')} <ChevronDown size={17} aria-hidden="true"/></button>
        </div>
        <div id={descriptionId} className="experience-editorial-full-description" hidden={!expanded}><ul className="experience-editorial-bullets">{details.map((line,index) => <li key={index}>{line}</li>)}</ul></div>
      </>}
        </> : <>
    <div className="experience-details-top">
      <div className="experience-institution">
        {item.logo && <img src={item.logo} alt={item.institution} className="experience-institution-logo" onError={event => { event.currentTarget.hidden = true }} />}
        <span>{item.organizationUrl ? <a href={item.organizationUrl} target="_blank" rel="noopener noreferrer">{item.institution} <ExternalLink size={13} aria-hidden="true"/></a> : item.institution} <small className="experience-tab-date">({compact.period})</small></span>
      </div>
      {!full && <Link className="experience-full-button" to={experiencePath(item.id)}>{fullLabel} <ArrowUpRight size={16} aria-hidden="true"/></Link>}
    </div>
    <h3>{item.title}</h3>
    <ExperienceMeta item={item} compact />
    <p className="experience-panel-description">{compact.summary}</p>
    {!!item.skills.length && <div className="experience-featured-skills">
      <strong>{pt ? 'Competências' : 'Competencies'}</strong>
      <div>{item.skills.slice(0,5).map(skill => <span key={skill}>{skill}</span>)}</div>
    </div>}
    <div className="experience-home-more">
      <button type="button" aria-expanded={expanded} aria-controls={descriptionId} onClick={() => setExpanded(value => !value)}>{expanded ? (pt ? 'Ler menos' : 'Read less') : (pt ? 'Ler mais' : 'Read more')} <ChevronDown size={14} aria-hidden="true"/></button>
      <div id={descriptionId} className="experience-home-extra" hidden={!expanded} tabIndex={expanded ? 0 : undefined}>
        <ul>{details.map((line,index) => <li key={index}>{line}</li>)}</ul>
        {!!resources.length && <div className="experience-panel-resources">{resources.map(({url,label}) => <a className="button button-secondary" key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={14} aria-hidden="true"/></a>)}</div>}
      </div>
    </div>
    </>}
    {!!related.length && <section className="experience-related">
      <h2>{full && <Layers size={23} aria-hidden="true"/>}{item.id === 'quantum-leagues' ? (pt ? 'Canais e atividades' : 'Channels & Activities') : (pt ? 'Projetos Relacionados' : 'Related Projects')}</h2>
      <div className={`experience-related-grid${full ? " experience-editorial-project-grid" : ""}`}>{related.map(project => {
        if (project.channel && project.publicUrl) {
          const ChannelIcon = project.channel === 'instagram' ? Instagram : project.channel === 'youtube' ? Youtube : project.channel === 'event' ? Calendar : Newspaper
          return <a key={project.title} className="experience-related-card experience-channel-card" data-channel={project.channel} href={project.publicUrl} target="_blank" rel="noopener noreferrer"><ChannelIcon size={30} aria-hidden="true"/><div className="experience-related-copy"><strong>{project.title}</strong><p>{project.description}</p></div><ExternalLink className="experience-channel-arrow" size={17} aria-hidden="true"/></a>
        }
        const body = <>
          {project.image && (full && project.fullImage ?
            <button type="button" className="experience-media-open" aria-label={(pt ? 'Ampliar imagem: ' : 'Enlarge image: ') + project.title} onClick={() => setOpenImage(gallery.indexOf(project))}>
              <SafeImage src={project.image} alt={project.title} className="experience-related-image" loading="lazy"/>
              <span className="experience-media-expand"><Maximize2 size={17} aria-hidden="true"/></span>
            </button> : <SafeImage src={project.image} alt={project.title} className="experience-related-image" loading="lazy"/> )}
          <div className="experience-related-copy">
            {project.private && <small>{pt ? 'Plataforma privada' : 'Private Platform'}</small>}
            <strong>{full && project.directLink && project.publicUrl ? <a href={project.publicUrl} target="_blank" rel="noopener noreferrer">{project.title} <ExternalLink size={13} aria-hidden="true"/></a> : project.title}</strong><p>{project.description}</p>
            {full && project.publicUrl && <a className="button button-secondary" href={project.publicUrl} target="_blank" rel="noopener noreferrer">{pt ? "Conhecer o projeto" : "Explore project"} <ExternalLink size={14} aria-hidden="true"/></a>}
            {project.diagram && <small className="experience-illustrative">{pt ? "Diagrama conceitual ilustrativo — não representa dados medidos." : "Illustrative conceptual diagram — not measured data."}</small>}
            {project.illustrative && <small className="experience-illustrative">{pt ? 'Exemplo ilustrativo — dados fictícios, sem dados de clientes.' : 'Illustrative example — synthetic data, no client data.'}</small>}
          </div>
        </>
        return full ? <article className="experience-related-card" key={project.title}>{body}</article> : project.directLink && project.publicUrl ? <a className="experience-related-card" href={project.publicUrl} target="_blank" rel="noopener noreferrer" key={project.title}>{body}<ExternalLink className="experience-related-arrow" size={18} aria-hidden="true"/></a> :
          <Link className="experience-related-card" key={project.title} to={experiencePath(item.id)}>{body}<ArrowUpRight className="experience-related-arrow" size={18} aria-hidden="true"/></Link>
      })}</div>
    </section>}
    {full && openImage !== null && <ImageLightbox items={gallery.map(project => ({src: project.fullImage!, alt: project.title, downloadName: project.fullImage!.split('/').at(-1)}))} index={openImage} onClose={() => setOpenImage(null)} onChange={setOpenImage} allowDownload details={<p>{gallery[openImage]?.description}</p>} />}
    {full && resources.length > 0 && <h2 className="experience-editorial-resources-title">{pt ? "Recursos e publicações" : "Resources & Publications"}</h2>}
    {full && <div className="experience-panel-resources">
      {resources.map(({url,label}) => <a className="button button-secondary" key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={14} aria-hidden="true"/></a>)}
      {full && <a className="button button-secondary" href={externalLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink size={14} aria-hidden="true"/></a>}
    </div>}
  </>
}
