import { officialProfileUrl } from '../assets/public/officialProfile'
import { DemandImage } from '../components/DemandImage'
import { BriefcaseBusiness, FileText, GraduationCap, Mail } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AboutGallery } from '../components/AboutGallery'
import { AboutCompact } from '../components/AboutCompact'
import { CapabilitiesSection } from '../components/CapabilitiesSection'
import { ContactForm } from '../components/ContactForm'
import { CvViewer } from '../components/CvViewer'
import { ExperienceSection } from '../components/ExperienceSection'
import { HeroTypeTitle } from '../components/HeroTypeTitle'
import { InteractiveAiVisual } from '../components/hero/InteractiveAiVisual'
import { MoreProjectCard } from '../components/MoreProjectCard'
import { ProjectCard } from '../components/ProjectCard'
import { SectionTitle } from '../components/SectionTitle'
import { SocialLinkList } from '../components/SocialLinks'
import { WorkProcessSection } from '../components/WorkProcessSection'
import { externalLinks } from '../config/externalLinks'
import { PORTFOLIO_HERO_CONTENT } from '../config/portfolioPositioning'
import { localizedAbout, localizedHome, localizedSiteSettings } from '../i18n/content'
import { useI18n } from '../i18n/I18nProvider'
import { useSiteContent } from '../providers/SiteContentProvider'
import { useHomeEntrance } from '../hooks/useHomeEntrance'
import { useHomeMotionEnabled } from '../features/home-loading/HomeMotionContext'
import { officialCvUrl } from '../assets/public/officialCv'

export function Home() {
  const { content, projects, selectedWork, additionalWork } = useSiteContent()
  const { locale, t } = useI18n()
  const [cvOpen, setCvOpen] = useState(false)
  const [additionalWorkExpanded, setAdditionalWorkExpanded] = useState(false)
  const homeRef = useRef<HTMLElement>(null)
  const aboutMediaRef = useRef<HTMLDivElement>(null)
  const [aboutReferenceHeight, setAboutReferenceHeight] = useState<number | null>(null)
  const homeMotionEnabled = useHomeMotionEnabled()
  useHomeEntrance(homeRef, homeMotionEnabled)

  // The photo + last contact line is the desktop height reference for About.
  // The right column never grows the section; its details open on demand.
  useEffect(() => {
    const media = aboutMediaRef.current
    if (!media) return
    const update = () => {
      const height = window.matchMedia('(min-width: 721px)').matches
        ? Math.ceil(media.getBoundingClientRect().height)
        : null
      setAboutReferenceHeight((previous) => previous === height ? previous : height)
    }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    observer?.observe(media)
    window.addEventListener('resize', update)
    update()
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  const home = localizedHome(content.home, locale)
  const about = localizedAbout(content.about, locale)
  const settings = localizedSiteSettings(content.siteSettings, locale)
  const mainCardScale = Math.min(130, Math.max(70, settings.mainCardScale ?? 100))
  const moreCardScale = Math.min(130, Math.max(70, settings.moreCardScale ?? 100))
  const portfolioScaleStyle = {
    '--main-card-scale': String(mainCardScale / 100),
    '--more-card-scale': String(moreCardScale / 100),
  } as CSSProperties

  const mainProjects = selectedWork
  const moreProjects = additionalWork

  const heroCopy = PORTFOLIO_HERO_CONTENT[locale]
  const professionalTitle = heroCopy.positioning

  return (
    <main className="portfolio-home" style={portfolioScaleStyle} ref={homeRef}
      data-home-motion={homeMotionEnabled ? 'running' : 'paused'}>
      <section className="hero hero-positioning hero-v3" aria-label={locale === 'pt-BR' ? 'Apresentação profissional' : 'Professional introduction'}>
        <div className="site-container hero-main hero-v3-layout">
          <div className="hero-v3-content">
            <div className="hero-v3-copy">
              <div className="hero-title-block">
                <HeroTypeTitle text={heroCopy.title} />
                <p className="hero-identity-subtitle">{heroCopy.subtitle}</p>
              </div>
              <p className="hero-description">
                {heroCopy.description}
              </p>
              <p className="hero-scientific-description">
                {locale === 'pt-BR' ? (
                  <><span>Minha formação em física e computação científica proporciona uma sólida base quantitativa,</span><br className="hero-scientific-break" /><span>usando técnicas de matemática e estatística aplicadas resultando em projetos de pesquisa e artigos internacionais.</span></>
                ) : heroCopy.scientificDescription}
              </p>
            </div>

            <div className="hero-v3-actions">
              <div className="hero-specializations tech-list" role="list" aria-label={locale === 'pt-BR' ? 'Especializações profissionais' : 'Professional specializations'}>
                {heroCopy.tags.map((skill) => (
                  <span className="hero-skill-tag" role="listitem" key={skill.full} aria-label={skill.full} title={skill.full}>
                    <span className="hero-tag-full" aria-hidden="true">{skill.full}</span>
                    <span className="hero-tag-short" aria-hidden="true">{skill.short}</span>
                  </span>
                ))}
              </div>
              <div className="hero-professional-details">
                <p><GraduationCap size={15} aria-hidden="true" />{heroCopy.education}</p>
                <p><BriefcaseBusiness size={14} aria-hidden="true" />{heroCopy.experience}</p>
              </div>
              <p className="hero-availability"><span aria-hidden="true" />{heroCopy.availability}</p>
              <div className="hero-actions">
                <a
                  className="button button-secondary"
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {t('heroViewWork')}
                </a>
                <a
                  className="button button-secondary"
                  href="/LCR-SolutionsArchitecture-IA-Quantum/about"
                >
                  {t('viewCv')}
                </a>
              </div>
            </div>
          </div>
        </div>
        <InteractiveAiVisual locale={locale} />
      </section>

      <section className="section selected-section" id="projects">
        <div className="site-container">
          <SectionTitle
            eyebrow="01 / Portfolio"
            title={t('selectedWork')}
            description={settings.projectsIntro || t('selectedDescription')}
            reveal="right"
          />
          {settings.architectureStatement && (
            <p className="architecture-statement">{settings.architectureStatement}</p>
          )}
          <div className="selected-grid">
            {mainProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} reveal="right" revealDelay={index * 80} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft additional-work-section" id="additional-work">
        <div className="site-container">
          <SectionTitle
            eyebrow="02 / Portfolio"
            title={t('moreProjects')}
            description={t('moreDescription')}
            reveal="left"
          />
          <div className="more-projects-grid" id="additional-work-list">
            {moreProjects.slice(0, additionalWorkExpanded ? 10 : 7).map((project, index) => (
              <MoreProjectCard key={project.id} project={project} revealDelay={Math.min(index * 45, 225)} />
            ))}
          </div>
          {moreProjects.length > 7 && (
            <div className="additional-work-toggle-wrap">
              <button type="button" className="additional-work-toggle" aria-expanded={additionalWorkExpanded}
                aria-controls="additional-work-list" onClick={() => setAdditionalWorkExpanded((expanded) => !expanded)}>
                {additionalWorkExpanded ? (locale === 'pt-BR' ? 'Ver menos' : 'Show less') : (locale === 'pt-BR' ? 'Ver mais' : 'Read more')}
              </button>
            </div>
          )}
        </div>
      </section>

      <CapabilitiesSection capabilities={settings.capabilities} projects={projects} />

      <ExperienceSection experiences={about.experiences} />

      <WorkProcessSection steps={settings.workProcess} compact />

      <section className="section home-about" id="about">
        <div className="site-container home-about-grid">
          <div className="about-media" data-reveal="right" ref={aboutMediaRef}>
            <div className="profile-frame">
              <DemandImage src={officialProfileUrl} alt="Leonardo Rossato" data-testid="official-profile-photo" />
            </div>

            {content.cvUrl && (
              <button
                className="button about-cv-button"
                type="button"
                onClick={() => setCvOpen(true)}
                aria-label={t('viewCv')}
              >
                <FileText size={16} />
                {t('viewCv')}
              </button>
            )}

            <SocialLinkList links={content.socialLinks} />
          </div>

          <AboutCompact
            professionalTitle={professionalTitle}
            intro={about.intro}
            bio={about.bio ?? []}
            valueProposition={about.valueProposition}
            experiences={about.experiences ?? []}
            matchingHeight={aboutReferenceHeight}
          />
          <div className="about-section-closing" aria-hidden="true" />

          <AboutGallery />
        </div>
      </section>


      <section className="section contact-section" id="contact">
        <div className="site-container contact-grid">
          <div className="contact-copy" data-reveal="left">
            <div className="eyebrow">07 / {t('contactEyebrow')}</div>
            <h2>{t('contactTitle')}</h2>
            <p>{settings.contactIntro || t('contactDescription')}</p>
            <div className="contact-contexts" aria-label={t('contactContextsLabel')}>
              <span>{t('contactCareer')}</span>
              <span>{t('contactProject')}</span>
              <span>{t('contactResearch')}</span>
              <span>{t('contactSpeaking')}</span>
            </div>
            <a className="contact-email" href={externalLinks.email}>
              <Mail size={17} />
              leo.c.rossato@gmail.com
            </a>
          </div>
          <div data-reveal="left" style={{ '--reveal-delay': '120ms' } as CSSProperties}><ContactForm /></div>
        </div>
      </section>

      {content.cvUrl && (
        <CvViewer open={cvOpen} url={content.cvUrl} onClose={() => setCvOpen(false)} />
      )}
    </main>
  )
}
