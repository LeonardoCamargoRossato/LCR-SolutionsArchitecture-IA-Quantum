import { withOfficialProfile } from '../assets/public/officialProfile'
import type { AboutContent } from '../domain/models/About'
import type { Project, ProjectStatus } from '../domain/models/Project'
import type { HomeContent, SiteSettingsContent } from '../domain/models/SiteContent'
import type { Locale } from './types'

export function localizedHome(home: HomeContent, locale: Locale): HomeContent {
  if (locale === 'en-US') return home
  return { ...home, ...(home.translations?.[locale] ?? {}) }
}

export function localizedAbout(about: AboutContent, locale: Locale): AboutContent {
  if (locale === 'en-US') return withOfficialProfile(about)
  return withOfficialProfile({ ...about, ...(about.translations?.[locale] ?? {}) })
}

export function localizedSiteSettings(
  settings: SiteSettingsContent,
  locale: Locale,
): SiteSettingsContent {
  if (locale === 'en-US') return settings
  return { ...settings, ...(settings.translations?.[locale] ?? {}) }
}

export function localizedProject(project: Project, locale: Locale): Project {
  const localized = locale === 'en-US'
    ? project
    : {
        ...project,
        ...(project.translations?.[locale] ?? {}),
        gallery: project.gallery.map((item) => ({
          ...item,
          caption: item.captionPt ?? item.caption,
          altText: item.altTextPt ?? item.altText,
        })),
        sections: {
          ...project.sections,
          ...(project.translations?.[locale]?.sections ?? {}),
        },
      }

  // Keep the approved public name stable even if an older CMS translation is loaded.
  if (localized.slug === 'cities-comparing' || localized.id === 'city-comparing') {
    return { ...localized, title: 'Cities Comparison' }
  }
  return localized
}

/** Translate standard status badges regardless of project CMS translation coverage. */
export function localizedProjectStatus(status: ProjectStatus, locale: Locale): string {
  if (locale === 'en-US') {
    return status === 'Projeto Acadêmico' ? 'Academic Project' : status
  }
  const portuguese: Partial<Record<ProjectStatus, string>> = {
    'Live': 'Ativo',
    'Private Platform': 'Plataforma Privada',
    'Case Study in Progress': 'Estudo de Caso em Desenvolvimento',
    'Coming Soon': 'Em breve',
    'Academic Project': 'Projeto Acadêmico',
    'Research in Progress': 'Pesquisa em andamento',
    'Projeto Acadêmico': 'Projeto Acadêmico',
  }
  return portuguese[status] ?? status
}
