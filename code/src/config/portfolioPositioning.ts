import type { Locale } from '../i18n/types'

/**
 * The public Hero must never mix PT and EN copy (including CMS hydration).
 * Short labels preserve meaning and accessible full labels on small screens.
 * Retain the existing physical hero assets and their original naming.
 */
export const PORTFOLIO_HERO_CONTENT = {
  'en-US': {
    title: 'AI Engineer & Software Developer',
    subtitle: 'Building Intelligent Solutions.',
    description: 'I design and build intelligent software combining AI, data engineering, hybrid RAG and systems architecture.',
    scientificDescription: 'My background in physics and scientific computing provides a strong quantitative foundation, using applied mathematics and statistics techniques resulting in research projects and international papers.',
    education: 'PhD Researcher in Computer Engineering at ITA | MSc & BSc in Physics',
    experience: 'Applied AI & Enterprise Automation at ProNext and Instituto Foton',
    availability: 'Open to professional opportunities',
    positioning: 'AI Engineer | Software Development | Applied AI | Systems Architecture',
    tags: [
      { full: 'LLMs & AI Agents', short: 'LLMs & Agents' },
      { full: 'RAG & Hybrid Retrieval', short: 'Hybrid RAG' },
      { full: 'Data & Optimization', short: 'Data & Opt.' },
      { full: 'Quantum Computing', short: 'Quantum' },
    ],
  },
  'pt-BR': {
    title: 'Engenheiro de IA & Desenvolvedor de Software',
    subtitle: 'Construindo Soluções Inteligentes.',
    description: 'Projeto e desenvolvo ferramentas e softwares inteligentes combinando inteligência artificial, engenharia de dados, RAG híbrido e arquitetura de sistemas.',
    scientificDescription: 'Minha formação em física e computação científica proporciona uma sólida base quantitativa, usando técnicas de matemática e estatística aplicadas resultando em projetos de pesquisa e artigos internacionais.',
    education: 'Pesquisador de doutorado em Engenharia da Computação no ITA | Mestre e bacharel em Física.',
    experience: 'IA Aplicada e Automação Empresarial na ProNext e no Instituto Foton.',
    availability: 'Aberto a oportunidades profissionais.',
    positioning: 'Engenheiro de IA | Desenvolvimento de Software | IA Aplicada | Arquitetura de Sistemas',
    tags: [
      { full: 'LLMs e Agentes de IA', short: 'LLMs e Agentes' },
      { full: 'RAG e Recuperação Híbrida', short: 'RAG Híbrido' },
      { full: 'Dados e Otimização', short: 'Dados/Otim.' },
      { full: 'Computação Quântica', short: 'Quântica' },
    ],
  },
} as const satisfies Record<Locale, {
  title: string
  subtitle: string
  description: string
  scientificDescription: string
  education: string
  experience: string
  availability: string
  positioning: string
  tags: ReadonlyArray<{ full: string; short: string }>
}>

export const PORTFOLIO_HERO_TITLE = PORTFOLIO_HERO_CONTENT['en-US'].title
export const PORTFOLIO_HERO_SUBTITLE = PORTFOLIO_HERO_CONTENT['en-US'].subtitle
export const PORTFOLIO_HERO_DESCRIPTION = PORTFOLIO_HERO_CONTENT['en-US'].description
export const PORTFOLIO_HERO_TAGS = PORTFOLIO_HERO_CONTENT['en-US'].tags.map(tag => tag.full)
export const PROFESSIONAL_POSITIONING = PORTFOLIO_HERO_CONTENT['en-US'].positioning

export const PORTFOLIO_SKILLS = {
  'en-US': ['LLMs', 'AI Agents', 'RAG & Hybrid Retrieval', 'Python', 'Data Engineering', 'Mathematical Optimization', 'Quantum Computing'],
  'pt-BR': ['LLMs', 'Agentes de IA', 'RAG & Recuperação Híbrida', 'Python', 'Engenharia de Dados', 'Otimização Matemática', 'Computação Quântica'],
} as const
