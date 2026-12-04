import type { Project } from '../domain/models/Project'
import { RETIRED_PROJECT_SLUGS } from '../config/retiredProjects'

/** Public card catalog. Case sections and galleries remain in their own
 * editorial sources; asset paths preserve the approved local originals. */
type Entry = Pick<Project, 'id' | 'slug' | 'title' | 'subtitle' | 'category' | 'status' | 'description' | 'technologies' | 'links' | 'featured' | 'badge' | 'translations'> & {
  media: { webp: string; png: string }
}

export const selectedWorkCatalog: ReadonlyArray<Entry> = [
  {
    id: 'foton-hub',
    slug: 'foton-hub',
    title: 'Foton Technology Ecosystem',
    subtitle: 'Enterprise Architecture, Research Systems & Technology Leadership',
    category: 'Enterprise Architecture / Research Systems / Technology Leadership',
    status: 'Private Platform',
    description: 'As Volunteer Chief Technology Officer at Instituto Foton, I designed and developed a technology ecosystem integrating enterprise software, institutional governance, scientific research tools and digital communication platforms. My work spans systems architecture, software development, data acquisition, application integration, workflow automation and technology management, from initial requirements to deployment.',
    technologies: ['Enterprise Architecture', 'React', 'TypeScript', 'SPFx', 'Microsoft 365', 'APIs', 'Workflow Automation'],
    links: { institutionUrl: 'https://institutofoton.org/' },
    featured: true,
    badge: 'FEATURED',
    translations: {
      'pt-BR': {
        title: 'Foton Technology Ecosystem',
        subtitle: 'Arquitetura Corporativa, Sistemas de Pesquisa e Liderança Tecnológica',
        category: 'Arquitetura Corporativa / Sistemas de Pesquisa / Liderança Tecnológica',
        status: 'Private Platform',
        description: 'Como Diretor de Tecnologia (CTO voluntário) do Instituto Foton, concebi e desenvolvi um ecossistema tecnológico que integra software corporativo, governança institucional, ferramentas de pesquisa científica e plataformas de comunicação digital. Minha atuação abrange arquitetura de sistemas, desenvolvimento de software, aquisição de dados, integração de aplicações, automação de fluxos de trabalho e gestão tecnológica, desde a definição dos requisitos até a publicação.',
        technologies: ['Arquitetura Corporativa', 'React', 'TypeScript', 'SPFx', 'Microsoft 365', 'APIs', 'Automação de Fluxos'],
      },
    },
    media: {
      webp: 'assets/projects/foton-hub/WebP/1789395184532-2e274ccc-e2ad-4c41-b7b8-a795f181f84b-FotonHub_CapaCard.webp',
      png: 'assets/projects/foton-hub/PNG/1789395184532-2e274ccc-e2ad-4c41-b7b8-a795f181f84b-FotonHub_CapaCard.png',
    },
  },
  {
    id: 'animefinder',
    slug: 'animefinder',
    title: 'AnimeFinder',
    subtitle: 'AI-Powered Discovery & Hybrid Retrieval Platform',
    category: 'AI Engineering / RAG / Intelligent Search Systems',
    status: 'Live',
    description: 'An AI-powered discovery and personal knowledge platform combining LLMs, semantic retrieval, structured database queries, statistical analysis, and hybrid query routing. Its architecture integrates Gemini reasoning, Supabase/PostgreSQL, pgvector embeddings and evidence-grounded answers.',
    technologies: ['LLMs', 'RAG', 'Hybrid Retrieval', 'Gemini API', 'Embeddings', 'pgvector', 'PostgreSQL', 'Supabase Edge Functions', 'Query Routing', 'Hamlet AI'],
    links: {
      liveUrl: 'https://leonardocamargorossato.github.io/AnimeFinder/',
      githubUrl: 'https://github.com/LeonardoCamargoRossato/AnimeFinder',
    },
    featured: true,
    translations: {
      'pt-BR': {
        title: 'AnimeFinder',
        subtitle: 'Plataforma de Descoberta com IA e Recuperação Híbrida',
        category: 'Engenharia de IA / RAG / Sistemas de Busca Inteligente',
        status: 'Live',
        description: 'Plataforma de descoberta e conhecimento pessoal com LLMs, recuperação semântica, consultas estruturadas, análise estatística e roteamento híbrido. Integra Gemini, Supabase/PostgreSQL, embeddings com pgvector e respostas fundamentadas em evidências.',
        technologies: ['LLMs', 'RAG híbrido', 'Gemini API', 'Embeddings', 'Busca semântica e vetorial', 'pgvector', 'PostgreSQL', 'Supabase Edge Functions', 'Roteamento de consultas', 'Hamlet AI'],
      },
    },
    media: {
      webp: 'assets/projects/animefinder/WebP/animefinder-01-landing-page.webp',
      png: 'assets/projects/animefinder/PNG/animefinder-01-landing-page.png',
    },
  },
  {
    id: 'city-comparing',
    slug: 'cities-comparing',
    title: 'Cities Comparison',
    subtitle: 'Data Engineering, Quantitative Analysis & Interactive Comparison',
    category: 'Data Engineering / Quantitative Research',
    status: 'Research Software',
    description: 'A research and data platform originating in MSc research in Physics and Econophysics at UFRGS. The project brings together reproducible data pipelines, ETL, statistical analysis, mathematical optimization, clustering and interactive visualization for comparative research.',
    technologies: ['Data Engineering', 'ETL', 'Python', 'SQL', 'Statistical Analysis', 'Optimization', 'Clustering', 'Interactive Visualization'],
    links: {
      liveUrl: 'https://leonardocamargorossato.github.io/CitiesComparing-ResearchPlatform/',
      researchUrl: 'https://analysis-socioeconomic-indicators.streamlit.app/',
      githubUrl: 'https://github.com/LeonardoCamargoRossato/CitiesComparing-ResearchPlatform',
    },
    featured: false,
    translations: {
      'pt-BR': {
        title: 'Cities Comparison',
        subtitle: 'Engenharia de Dados, Análise Quantitativa e Comparação Interativa',
        category: 'Engenharia de Dados / Pesquisa Quantitativa',
        status: 'Research Software',
        description: 'Plataforma de pesquisa e dados originada no mestrado em Física e Econofísica na UFRGS. O projeto reúne pipelines reprodutíveis, ETL, análise estatística, otimização matemática, clustering e visualização interativa para pesquisa comparativa.',
        technologies: ['Engenharia de Dados', 'ETL', 'Python', 'SQL', 'Análise Estatística', 'Otimização', 'Clustering', 'Visualização Interativa'],
      },
    },
    media: {
      webp: 'assets/projects/cities-comparing/WebP/1789395964303-3c1f29cc-c8bd-42d7-8a7d-752b81756026-CitiesComparing_CapaCard.webp',
      png: 'assets/projects/cities-comparing/PNG/1789395964303-3c1f29cc-c8bd-42d7-8a7d-752b81756026-CitiesComparing_CapaCard.png',
    },
  },
]

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export function isSelectedWork(value: string | Pick<Project, 'id' | 'slug'>) {
  const keys = typeof value === 'string' ? [value] : [value.id, value.slug]
  return selectedWorkCatalog.some((project) => keys.includes(project.id) || keys.includes(project.slug))
}

export function getSelectedWork(): Project[] {
  return selectedWorkCatalog.filter((project) => !RETIRED_PROJECT_SLUGS.has(project.slug)).map((entry, index) => {
    const { media, ...project } = entry
    const url = base + media.webp
    return {
      ...project,
      order: index + 1,
      sortOrder: index + 1,
      visible: true,
      source: 'main',
      placement: 'main',
      caseStudy: true,
      caseEnabled: true,
      theme: 'default',
      imageType: 'real-screenshot',
      sections: {},
      gallery: [],
      coverImage: {
        id: project.id + '-official-cover',
        name: project.title + ' cover',
        path: media.png,
        url,
        cardUrl: url,
        thumbnailUrl: url,
        fullUrl: base + media.png,
        mimeType: 'image/webp',
        category: 'Projects',
        imageType: 'real-screenshot',
      },
    }
  })
}
