import { DemandImage } from './DemandImage'
import { ChevronDown, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { externalLinks } from '../config/externalLinks'
import { useI18n } from '../i18n/I18nProvider'
import type { Locale } from '../i18n/types'
import { officialProfileUrl } from '../assets/public/officialProfile'
import { useTheme } from '../providers/ThemeProvider'
import { FlagIcon } from './header/FlagIcon'
import { scrollToHomeSection } from './RouteScroll'
import './header/header-controls.css'

const LANGUAGES: ReadonlyArray<{ locale: Locale; label: string }> = [
  { locale: 'en-US', label: 'EN USA' },
  { locale: 'pt-BR', label: 'PT BR' },
]

const HOME_SECTIONS = [
  { id: 'hero', en: 'Hero', pt: 'Início' },
  { id: 'projects', en: 'Featured Projects', pt: 'Projetos em Destaque' },
  { id: 'experience', en: 'Professional Experience', pt: 'Experiência Profissional' },
  { id: 'capabilities', en: 'Technical Capabilities', pt: 'Competências Técnicas' },
  { id: 'additional-work', en: 'Additional Work', pt: 'Projetos Adicionais' },
  { id: 'how-i-work', en: 'LCR Framework', pt: 'LCR Framework' },
  { id: 'about', en: 'About Me', pt: 'Sobre Mim' },
  { id: 'contact', en: 'Contact', pt: 'Contato' },
] as const

function readActiveSection(header: HTMLElement | null): string {
  const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 66)
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  // Use a reading line inside the visible area, not an exact pixel boundary.
  const readingLine = Math.max(headerBottom, padding) + Math.min(100, window.innerHeight * .12)
  let current: string = 'hero'
  for (const { id } of HOME_SECTIONS) {
    const section = document.getElementById(id)
    if (section && section.getBoundingClientRect().top <= readingLine) current = id
  }
  const contact = document.getElementById('contact')
  if (contact && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
    && contact.getBoundingClientRect().top < window.innerHeight) current = 'contact'
  return current
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [sectionsOpen, setSectionsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>('hero')
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const sectionsRef = useRef<HTMLDivElement>(null)
  const sectionsButtonRef = useRef<HTMLButtonElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [experienceOpen, setExperienceOpen] = useState(false)
  const experienceRef = useRef<HTMLDivElement>(null)
  const experienceButtonRef = useRef<HTMLButtonElement>(null)
  const pickerRef = useRef<HTMLDivElement>(null)
  const pickerButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { locale, setLocale, t } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const selectedLanguage = LANGUAGES.find(option => option.locale === locale) ?? LANGUAGES[0]

  useEffect(() => {
    setOpen(false)
    setSectionsOpen(false)
    setLanguageOpen(false)
    setExperienceOpen(false)
  }, [location.pathname])

  // Event-driven scroll spy: one geometry read per frame, only during scroll or layout changes.
  useEffect(() => {
    if (location.pathname !== '/') { setActiveSection(null); return }
    setActiveSection('hero')
    let frame = 0
    let home: HTMLElement | null = null
    const update = () => {
      frame = 0
      const current = readActiveSection(headerRef.current)
      setActiveSection(previous => previous === current ? previous : current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule)
    const mount = () => {
      const next = document.querySelector<HTMLElement>('main.portfolio-home')
      if (!next || home === next) return
      home = next
      resize?.observe(home)
      for (const { id } of HOME_SECTIONS) {
        const section = document.getElementById(id)
        if (section) resize?.observe(section)
      }
      observer.disconnect()
      schedule()
    }
    const observer = new MutationObserver(mount)
    observer.observe(document.body, { childList: true, subtree: true })
    if (headerRef.current) resize?.observe(headerRef.current)
    mount()
    window.addEventListener('scroll', schedule, { passive: true, capture: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize?.disconnect()
      window.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', schedule)
    }
  }, [location.pathname])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 980px)')
    const reset = () => { setOpen(false); setSectionsOpen(false); setExperienceOpen(false) }
    media.addEventListener('change', reset)
    return () => media.removeEventListener('change', reset)
  }, [])

  useEffect(() => {
    if (!sectionsOpen && !open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (open) {
        if (!navRef.current?.contains(event.target) && !mobileButtonRef.current?.contains(event.target)) {
          setOpen(false); setSectionsOpen(false); setExperienceOpen(false)
        }
      } else if (!sectionsRef.current?.contains(event.target)) setSectionsOpen(false)
    }
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || (open && experienceOpen)) return
      setSectionsOpen(false)
      setOpen(false)
      ;(open ? mobileButtonRef : sectionsButtonRef).current?.focus({ preventScroll: true })
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onEscape)
    }
  }, [sectionsOpen, open, experienceOpen])

  useEffect(() => {
    if (!languageOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) setLanguageOpen(false)
    }
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLanguageOpen(false)
        pickerButtonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onEscape)
    }
  }, [languageOpen])

  useEffect(() => {
    if (!experienceOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !experienceRef.current?.contains(event.target)) setExperienceOpen(false)
    }
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExperienceOpen(false)
        experienceButtonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onEscape)
    }
  }, [experienceOpen])

  const chooseLanguage = (selected: Locale) => {
    setLocale(selected)
    setLanguageOpen(false)
    pickerButtonRef.current?.focus()
  }

  const goToSection = (sectionId: string, experienceId?: string) => {
    setActiveSection(sectionId)
    const scroll = () => {
      window.setTimeout(() => {
        if (experienceId) {
          const tab = document.querySelector<HTMLButtonElement>(`[role="tab"][id$="-experience-${experienceId}"]`)
          tab?.click()
        }
        scrollToHomeSection(sectionId)
      }, 60)
    }

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollSection: sectionId, experienceId, smoothSectionScroll: true } })
    } else {
      scroll()
    }
    if (sectionsOpen || open) (open ? mobileButtonRef : sectionsButtonRef).current?.focus({ preventScroll: true })
    setOpen(false)
    setSectionsOpen(false)
    setExperienceOpen(false)
  }

  return (
    <div className="site-header-space">
    <header className="site-header" ref={headerRef}>
      <div className="site-container header-inner">
        <Link to="/" className="brand" aria-label={locale === 'pt-BR' ? 'Início — Leonardo Camargo Rossato' : 'Leonardo Camargo Rossato home'}>
          <span className="brand-avatar">
            <DemandImage src={officialProfileUrl} alt="" aria-hidden="true" data-testid="official-profile-header" />
          </span>
          <span className="brand-name">Leonardo Camargo Rossato</span>
        </Link>

        <nav ref={navRef} id="portfolio-primary-navigation" className={`nav ${open ? 'nav-open' : ''}`} aria-label={locale === 'pt-BR' ? 'Navegação principal' : 'Primary navigation'}>
          <div className="section-nav-picker" ref={sectionsRef}>
            <button ref={sectionsButtonRef} type="button" className="section-nav-trigger" aria-label={locale === 'pt-BR' ? 'Navegar pelas seções' : 'Navigate sections'} aria-expanded={sectionsOpen} aria-controls="section-nav-options"
              onClick={() => { if (location.pathname === '/') setActiveSection(readActiveSection(headerRef.current)); setExperienceOpen(false); setLanguageOpen(false); setSectionsOpen(value => !value) }}>
              <Menu size={19} aria-hidden="true" />
            </button>
            {(sectionsOpen || (open && !experienceOpen)) && <div className="section-nav-options" id="section-nav-options" aria-label={locale === 'pt-BR' ? 'Seções da página inicial' : 'Home sections'}>
              {HOME_SECTIONS.map((section, index) => <button key={section.id} type="button" data-section-id={section.id}
                aria-current={activeSection === section.id ? 'location' : undefined} onClick={() => goToSection(section.id)}>
                <span className="section-nav-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{locale === 'pt-BR' ? section.pt : section.en}</span>
                <span className="section-nav-indicator" aria-hidden="true" />
              </button>)}
            </div>}
          </div>
          <div className="experience-nav-picker" ref={experienceRef}>
            <button ref={experienceButtonRef} type="button" className="experience-nav-trigger" aria-haspopup="true" aria-expanded={experienceOpen} aria-controls="experience-nav-options" onClick={() => { setSectionsOpen(false); setLanguageOpen(false); setExperienceOpen(value => !value) }}>
              {t('experienceNav')} <ChevronDown size={14} aria-hidden="true" />
            </button>
            {experienceOpen && <div className="experience-nav-options" id="experience-nav-options" role="menu">
              <button type="button" role="menuitem" onClick={() => goToSection('projects')}>{t('experienceSelectedWork')}</button>
              <button type="button" role="menuitem" onClick={() => goToSection('experience', 'pronext')}>{t('experienceProNext')}</button>
              <button type="button" role="menuitem" onClick={() => goToSection('experience', 'foton-cto')}>{t('experienceFoton')}</button>
              <button type="button" role="menuitem" onClick={() => goToSection('additional-work')}>{t('experienceAdditionalWork')}</button>
            </div>}
          </div>
          <button type="button" onClick={() => goToSection('about')}>{t('about')}</button>
          <button type="button" onClick={() => goToSection('contact')}>{t('contact')}</button>
        </nav>

        {/* Always visible on desktop and mobile, even when navigation is collapsed. */}
        <div className="header-controls">
          <a className="header-social-link" href={externalLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={17} aria-hidden="true" /></a>
          <a className="header-social-link" href={externalLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={17} aria-hidden="true" /></a>
          <div className="language-picker" ref={pickerRef}>
            <button
              ref={pickerButtonRef}
              type="button"
              className="language-picker-trigger"
              aria-label={locale === 'pt-BR' ? `Idioma: ${selectedLanguage.label}. Selecionar idioma` : `Language: ${selectedLanguage.label}. Select language`}
              aria-haspopup="true"
              aria-expanded={languageOpen}
              aria-controls="portfolio-language-options"
              onClick={() => { setSectionsOpen(false); setOpen(false); setExperienceOpen(false); setLanguageOpen(value => !value) }}
            >
              <span className="language-flag" aria-hidden="true"><FlagIcon locale={selectedLanguage.locale} /></span>
              <span className="language-picker-label">{selectedLanguage.label}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>
            {languageOpen && (
              <div className="language-picker-options" id="portfolio-language-options" aria-label={locale === 'pt-BR' ? 'Escolha o idioma' : 'Choose language'}>
                {LANGUAGES.map(option => (
                  <button
                    type="button"
                    key={option.locale}
                    className="language-picker-option"
                    aria-pressed={locale === option.locale}
                    onClick={() => chooseLanguage(option.locale)}
                  >
                    <span className="language-flag" aria-hidden="true"><FlagIcon locale={option.locale} /></span>
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={locale === 'pt-BR' ? (theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro') : (theme === 'dark' ? 'Use light theme' : 'Use dark theme')}
            title={locale === 'pt-BR' ? (theme === 'dark' ? 'Modo claro' : 'Modo escuro') : (theme === 'dark' ? 'Light mode' : 'Dark mode')}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            ref={mobileButtonRef}
            className="menu-button"
            aria-label={locale === 'pt-BR' ? 'Abrir ou fechar menu' : 'Toggle navigation'}
            aria-expanded={open}
            aria-controls="portfolio-primary-navigation"
            onClick={() => { if (location.pathname === '/') setActiveSection(readActiveSection(headerRef.current)); setLanguageOpen(false); setExperienceOpen(false); setSectionsOpen(false); setOpen(value => !value) }}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
    </div>
  )
}
