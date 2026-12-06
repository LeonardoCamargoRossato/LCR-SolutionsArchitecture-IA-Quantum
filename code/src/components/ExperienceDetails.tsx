import { ArrowUpRight, ExternalLink, Maximize2, Briefcase, CalendarDays, ChevronDown, Bot, BookOpen, Layers } from 'lucide-react'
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
  const [expanded, setExpanded] = useState(false)
  const proNext = full && item.id === 'pronext'
  const details = item.description.split('\n\n')
  const highlights = pt ? [
    'Aplicações empresariais end-to-end no Microsoft Power Platform.',
    'Power Apps, Power Fx, Power Automate, SharePoint e Dataverse.',
    'Pipelines de automação, integrações, CRUD e engenharia de dados.',
    'Agente de IA com Microsoft Copilot para interpretação de documentos e extração de informações.',
    'Governança, ambientes DEV/PROD, Entra ID, RBAC e ALM.',
    'Padrões técnicos, manutenção, segurança e documentação de governança.',
  ] : [
    'End-to-end enterprise applications in Microsoft Power Platform.',
    'Power Apps, Power Fx, Power Automate, SharePoint and Dataverse.',
    'Automation pipelines, integrations, CRUD and data engineering.',
    'AI agent with Microsoft Copilot for document interpretation and information extraction.',
    'Governance, DEV/PROD environments, Entra ID, RBAC and ALM.',
    'Technical standards, maintainability, security and governance documentation.',
  ]
  const resources = resourcesForExperience(item, locale)
  const fullLabel = pt ? 'Ver experiência completa' : 'View Full Experience'
  const related = full ? item.related : item.id === 'pronext' ? item.related.slice(0,1) : item.related
  const gallery = related.filter(project => project.fullImage)
  return <>
    {proNext ? <>
      <header className="pronext-heading">
        <a className="pronext-brand-link" href={item.organizationUrl} target="_blank" rel="noopener noreferrer" title={pt ? 'Visitar o site da ProNext' : 'Visit the ProNext website'}>
          <img src={item.logo} alt="ProNext" width="180" height="40" />
          <ExternalLink size={18} aria-hidden="true" />
        </a>
        <div className="pronext-heading-copy">
          <h1>{pt ? <><span>Desenvolvimento de Software</span> e Automação Empresarial</> : <><span>Software Development</span> &amp; Enterprise Automation</>}</h1>
          <p>Microsoft Power Platform · {pt ? 'Automação · IA · Governança' : 'Automation · AI · Governance'}</p>
        </div>
      </header>
      <div className="pronext-meta">
        <span><Briefcase size={18} aria-hidden="true"/>{item.affiliation}</span>
        <span><CalendarDays size={18} aria-hidden="true"/>{item.period} · {item.duration}</span>
      </div>
      <div className="pronext-overview">
        <ul className="pronext-bullets">{highlights.map(line => <li key={line}>{line}</li>)}</ul>
        <aside className="pronext-context" aria-label={pt ? 'Contexto dos projetos' : 'Project context'}>
          <div><Bot size={28} aria-hidden="true"/><div><strong>{pt ? 'Copilot e interpretação de documentos' : 'Copilot & Document Interpretation'}</strong><p>{pt ? 'Projeto para uma empresa internacional sediada na ' : 'Project for an international company headquartered in '}<b>{pt ? 'Suíça' : 'Switzerland'}</b>.</p></div></div>
          <div><BookOpen size={28} aria-hidden="true"/><div><strong>{pt ? 'Boas práticas Power Platform' : 'Power Platform Best Practices'}</strong><p>{pt ? 'Projeto para uma multinacional de consultoria e auditoria originalmente sediada no ' : 'Project for a multinational consulting and auditing company originally headquartered in '}<b>{pt ? 'Brasil' : 'Brazil'}</b>.</p></div></div>
        </aside>
      </div>
      <div className="pronext-read-more">
        <button type="button" aria-expanded={expanded} aria-controls="pronext-full-description" onClick={() => setExpanded(value => !value)}>{expanded ? (pt ? 'Ler menos' : 'Read less') : (pt ? 'Ler mais' : 'Read more')} <ChevronDown size={17} aria-hidden="true"/></button>
      </div>
      <div id="pronext-full-description" hidden={!expanded}><ul className="pronext-bullets">{details.map(line => <li key={line}>{line}</li>)}</ul></div>
    </> : <>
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
    </>}
    {!!related.length && <section className="experience-related">
      <h2>{proNext && <Layers size={23} aria-hidden="true"/>}{pt ? 'Projetos Relacionados' : 'Related Projects'}</h2>
      <div className={`experience-related-grid${full && !proNext ? " experience-related-rows" : proNext ? " pronext-project-grid" : ""}`}>{related.map(project => {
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
