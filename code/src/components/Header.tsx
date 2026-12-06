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
import './header/header-controls.css'

const LANGUAGES: ReadonlyArray<{ locale: Locale; label: string }> = [
  { locale: 'en-US', label: 'EN USA' },
  { locale: 'pt-BR', label: 'PT BR' },
]

export function Header() {
  const [open, setOpen] = useState(false)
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
    setLanguageOpen(false)
    setExperienceOpen(false)
  }, [location.pathname])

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
    const scroll = () => {
      window.setTimeout(() => {
        if (experienceId) {
          const tab = document.querySelector<HTMLButtonElement>(`[role="tab"][id$="-experience-${experienceId}"]`)
          tab?.click()
        }
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 60)
    }

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollSection: sectionId, experienceId } })
    } else {
      scroll()
    }
    setOpen(false)
    setExperienceOpen(false)
  }

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="brand" aria-label={locale === 'pt-BR' ? 'Início — Leonardo Camargo Rossato' : 'Leonardo Camargo Rossato home'}>
          <span className="brand-avatar">
            <DemandImage src={officialProfileUrl} alt="" aria-hidden="true" data-testid="official-profile-header" />
          </span>
          <span className="brand-name">Leonardo Camargo Rossato</span>
        </Link>

        <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label={locale === 'pt-BR' ? 'Navegação principal' : 'Primary navigation'}>
          <div className="experience-nav-picker" ref={experienceRef}>
            <button ref={experienceButtonRef} type="button" className="experience-nav-trigger" aria-haspopup="true" aria-expanded={experienceOpen} aria-controls="experience-nav-options" onClick={() => setExperienceOpen(value => !value)}>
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
              onClick={() => setLanguageOpen(value => !value)}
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
            className="menu-button"
            aria-label={locale === 'pt-BR' ? 'Abrir ou fechar menu' : 'Toggle navigation'}
            aria-expanded={open}
            onClick={() => { setLanguageOpen(false); setOpen(value => !value) }}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  )
}
