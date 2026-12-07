import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { professionalExperiences, experienceCompact } from '../data/professionalExperiences'
import { Availability, ExperienceDetails } from './ExperienceDetails'
import type { Experience } from '../domain/models/About'
import { useI18n } from '../i18n/I18nProvider'
import { useLocation } from 'react-router-dom'

export function ExperienceSection({ experiences }: { experiences?: Experience[] }) {
  const { t, locale } = useI18n()
  const location = useLocation()
  const prefix = useId()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [horizontal, setHorizontal] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const swipeStartX = useRef<number | null>(null)

  const items = professionalExperiences(experiences, locale)
  const selected = items.find(item => item.id === selectedId) ?? items[0]
  const selectedIndex = Math.max(0, items.findIndex(item => item.id === selected.id))
  const selectedTone = 'experience-brand-' + selected.tone

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)')
    const update = () => {
      setHorizontal(media.matches)
      if (!media.matches) setMobileMenuOpen(false)
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const requested = (location.state as { experienceId?: string } | null)?.experienceId
    if (requested && items.some((experience) => experience.id === requested)) setSelectedId(requested)
  }, [location.key])

  if (!selected) return null


  const tabId = (id: string) => `${prefix}-experience-${id}`
  const panelId = `${prefix}-experience-panel`
  const headingId = `${prefix}-experience-heading`
  const mobileMenuId = `${prefix}-experience-mobile-menu`

  const navigateTabs = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else if (event.key === (horizontal ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % items.length
    else if (event.key === (horizontal ? 'ArrowLeft' : 'ArrowUp')) next = (index - 1 + items.length) % items.length
    else return

    event.preventDefault()
    setSelectedId(items[next].id)
    document.getElementById(tabId(items[next].id))?.focus()
  }

  const selectExperience = (id: string) => {
    setSelectedId(id)
    setMobileMenuOpen(false)
  }

  const selectByIndex = (index: number) => {
    if (!items.length) return
    const normalized = (index + items.length) % items.length
    selectExperience(items[normalized].id)
  }

  const selectPrevious = () => selectByIndex(selectedIndex - 1)
  const selectNext = () => selectByIndex(selectedIndex + 1)

  return (
    <section className="section experience-section" id="experience">
      <div className="site-container">
        <div className="section-title section-title-stacked" data-reveal="scale">
          <div>
            <div className="eyebrow">03 / {t('experienceEyebrow')}</div>
            <h2 id={headingId}>{t('experienceTitle')}</h2>
          </div>
        </div>

        <Availability />
        <div className="experience-browser" data-reveal="scale" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
          <div className="experience-mobile-select">
            <button
              className={`experience-mobile-trigger ${selectedTone}`}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuId}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span>
                <strong>{selected.institution} <span className="experience-tab-date">({experienceCompact(selected,locale).period})</span></strong>
                <small>{experienceCompact(selected,locale).title}</small>
              </span>
              <ChevronDown
                className={mobileMenuOpen ? 'is-open' : ''}
                size={20}
                aria-hidden="true"
              />
            </button>

            {mobileMenuOpen && (
              <div className="experience-mobile-menu" id={mobileMenuId} role="menu">
                {items.map((item) => {
                  const active = selected.id === item.id
                  const toneClass = 'experience-brand-' + item.tone
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      className={`${toneClass}${active ? ' is-active' : ''}`}
                      onClick={() => selectExperience(item.id)}
                    >
                      <span>
                        <strong>{item.institution} <span className="experience-tab-date">({experienceCompact(item,locale).period})</span></strong>
                        <small>{experienceCompact(item,locale).title}</small>
                      </span>
                      {active && <Check size={17} aria-hidden="true" />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="experience-tabs-shell">
            <div
              className="experience-tabs"
              role="tablist"
              aria-labelledby={headingId}
              aria-orientation={horizontal ? 'horizontal' : 'vertical'}
            >
              {items.map((item, index) => (
                <button
                  className={`experience-tab experience-brand-${item.tone}${index < 3 ? ' experience-tab-priority' : ' experience-tab-compact'}`}
                  key={item.id}
                  id={`${prefix}-experience-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected.id === item.id}
                  aria-controls={panelId}
                  tabIndex={selected.id === item.id ? 0 : -1}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => navigateTabs(event, index)}
                >
                  <span className="experience-tab-institution">{item.institution} <span className="experience-tab-date">({experienceCompact(item,locale).period})</span></span>
                  <span className="experience-tab-title">{experienceCompact(item,locale).title}</span>
                  {index < 3 && <span className="experience-tab-note">{item.id === 'pronext' ? (locale === 'pt-BR' ? 'Estágio' : 'Internship') : item.commitment}{item.id === 'ita' && item.coursework ? ' · ' + item.coursework : ''}</span>}
                </button>
              ))}
            </div>
          </div>

          <article
            className={`experience-panel ${selectedTone}`}
            id={panelId}
            data-experience-id={selected.id}
            role="tabpanel"
            aria-labelledby={tabId(selected.id)}
            tabIndex={0}
            onTouchStart={(event) => {
              swipeStartX.current = event.touches[0]?.clientX ?? null
            }}
            onTouchEnd={(event) => {
              const startX = swipeStartX.current
              const endX = event.changedTouches[0]?.clientX
              swipeStartX.current = null
              if (startX == null || endX == null) return
              const delta = endX - startX
              if (Math.abs(delta) < 48) return
              if (delta < 0) selectNext()
              else selectPrevious()
            }}
          >
            <ExperienceDetails key={selected.id} item={selected} />
          </article>

          <div className="experience-mobile-pager" aria-label={locale === 'pt-BR' ? 'Navegar pelas experiências' : 'Navigate experiences'}>
            <button
              type="button"
              onClick={selectPrevious}
              aria-label={locale === 'pt-BR' ? 'Experiência anterior' : 'Previous experience'}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span aria-live="polite">{selectedIndex + 1}</span>
            <button
              type="button"
              onClick={selectNext}
              aria-label={locale === 'pt-BR' ? 'Próxima experiência' : 'Next experience'}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
