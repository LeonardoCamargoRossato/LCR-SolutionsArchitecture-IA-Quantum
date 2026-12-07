import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ExperienceDetails } from '../components/ExperienceDetails'
import { professionalExperiences } from '../data/professionalExperiences'
import { localizedAbout } from '../i18n/content'
import { useI18n } from '../i18n/I18nProvider'
import { useSiteContent } from '../providers/SiteContentProvider'
import { NotFound } from './NotFound'

export function ExperiencePage() {
  const { id } = useParams()
  const { locale } = useI18n()
  const { content } = useSiteContent()
  const item = professionalExperiences(localizedAbout(content.about, locale).experiences, locale)
    .find(row => row.id === (id === 'foton' ? 'foton-cto' : id === 'lacq-feynman' ? 'quantum-leagues' : id))
  if (!item) return <NotFound />
  const pt = locale === 'pt-BR'
  return <main className="experience-full-page">
    <div className="site-container">
      <Link className="button button-secondary" to="/" state={{ scrollSection: 'experience', experienceId: item.id }}>
        <ArrowLeft size={17} aria-hidden="true"/>{pt ? 'Voltar à Experiência Profissional' : 'Back to Professional Experience'}
      </Link>
      <article className={`experience-panel experience-brand-${item.tone}`} data-experience-id={item.id}>
        <ExperienceDetails key={item.id} item={item} full />
      </article>
    </div>
  </main>
}
