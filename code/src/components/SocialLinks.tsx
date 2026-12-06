
import { AtSign, Building2, Github, Globe, GraduationCap, Instagram, Linkedin, Mail } from 'lucide-react'
import { externalLinks } from '../config/externalLinks'
import { useI18n } from '../i18n/I18nProvider'
import type { SocialLink } from '../domain/models/SiteContent'

function SocialIcon({ name, size = 19 }: { name: string; size?: number }) {
  const normalized = name.toLowerCase()
  if (normalized.includes('github')) return <Github size={size} />
  if (normalized.includes('linkedin')) return <Linkedin size={size} />
  if (normalized.includes('instagram')) return <AtSign size={size} />
  if (normalized.includes('mail')) return <Mail size={size} />
  if (normalized.includes('building')) return <Building2 size={size} />
  return <Globe size={size} />
}


/** Home About: five icon-only destinations and a separate readable email. */
export function AboutContactLinks({ links }: { links: SocialLink[] }) {
  const { locale } = useI18n()
  const items = [
    { id: 'linkedin', label: 'LinkedIn', url: externalLinks.linkedin, icon: <Linkedin size={20} /> },
    { id: 'github', label: 'GitHub', url: externalLinks.github, icon: <Github size={20} /> },
    { id: 'instagram', label: 'Instagram', url: externalLinks.instagram, icon: <Instagram size={20} /> },
    { id: 'lattes', label: locale === 'pt-BR' ? 'Currículo Lattes' : 'Lattes CV', url: externalLinks.lattes, icon: <GraduationCap size={22} /> },
    { id: 'foton', label: 'Instituto Foton', url: externalLinks.foton, icon: (
      <svg width="22" height="24" viewBox="0 0 438 494" aria-hidden="true">
        <image href={import.meta.env.BASE_URL + 'assets/institutions/svg/instituto-foton.svg'} width="1581" height="494" />
      </svg>
    ) },
  ]
  return (
    <div className="about-contact-compact">
      <div className="about-contact-icons" aria-label={locale === 'pt-BR' ? 'Redes e perfis profissionais' : 'Social and professional profiles'}>
        {items.map(item => (
          <a key={item.id} data-social-id={item.id}
            href={links.find(link => link.id === item.id && link.visible)?.url || item.url}
            target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>
            <span aria-hidden="true">{item.icon}</span>
          </a>
        ))}
      </div>
      <a className="about-contact-email" href={externalLinks.email}>
        <Mail size={17} aria-hidden="true" />
        <span>leo.c.rossato@gmail.com</span>
      </a>
    </div>
  )
}

export function SocialLinkList({ links }: { links: SocialLink[] }) {
  return (
    <div className="about-social-list">
      {[...links]
        .filter((link) => link.visible)
        .sort((a, b) => a.order - b.order)
        .map((link) => {
          const external = link.url.startsWith('http')
          return (
            <a
              key={link.id}
              href={link.url}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="about-social-link"
            >
              <span className="about-social-link-icon" aria-hidden="true">
                <SocialIcon name={link.icon || link.platform} size={17} />
              </span>
              <span>{link.label || link.platform}</span>
            </a>
          )
        })}
    </div>
  )
}

export function SocialIconRow({ links }: { links: SocialLink[] }) {
  return (
    <div className="social-icon-row">
      {[...links]
        .filter((link) => link.visible)
        .sort((a, b) => a.order - b.order)
        .map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
            aria-label={link.platform}
            title={link.platform}
          >
            <SocialIcon name={link.icon || link.platform} />
          </a>
        ))}
    </div>
  )
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="social-grid">
      {[...links]
        .filter((link) => link.visible)
        .sort((a, b) => a.order - b.order)
        .map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noreferrer' : undefined}
          >
            <SocialIcon name={link.icon || link.platform} />
            <div>
              <strong>{link.platform}</strong>
              <span>{link.label}</span>
            </div>
          </a>
        ))}
    </div>
  )
}
