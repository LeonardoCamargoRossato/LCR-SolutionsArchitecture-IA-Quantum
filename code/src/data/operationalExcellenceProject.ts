import type { Project } from '../domain/models/Project'

const assetRoot = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}assets/projects/operational-excellence/`

const operationalExcellenceSlides = [
  {
    id: 'operational-excellence-02-scopus-current-results',
    stem: 'operational-excellence-02-scopus-current-results',
    caption: 'Scopus screening dashboard — current results',
    captionPt: 'Painel de triagem Scopus — resultados atuais',
    altText: 'Scopus review dashboard showing the current record and screening counts with publication year and thematic area charts',
    altTextPt: 'Painel da revisão Scopus com contagens atuais de registros e triagem, gráfico de ano de publicação e áreas temáticas',
  },
  {
    id: 'operational-excellence-03-scopus-unique-records',
    stem: 'operational-excellence-03-scopus-unique-records',
    caption: 'Scopus screening — unique records and descriptive charts',
    captionPt: 'Triagem Scopus — registros únicos e gráficos descritivos',
    altText: 'Scopus screening dashboard showing unique records, publication years, subject areas, and first-author and journal countries',
    altTextPt: 'Painel da triagem Scopus com registros únicos, anos de publicação, áreas temáticas e países do primeiro autor e do periódico',
  },
  {
    id: 'operational-excellence-04-screening-candidates',
    stem: 'operational-excellence-04-screening-candidates',
    caption: 'Scopus screening — candidates for staged review',
    captionPt: 'Triagem Scopus — candidatos à revisão em etapas',
    altText: 'Scopus review charts for a candidate set, with publication year, topic, first-author country, and journal country distributions',
    altTextPt: 'Gráficos da revisão Scopus para um conjunto candidato, com distribuições por ano, tema, país do primeiro autor e país do periódico',
  },
  {
    id: 'operational-excellence-05-seminar-workpaper',
    stem: 'operational-excellence-05-seminar-workpaper',
    caption: 'UNIFESP seminar workpaper — research overview',
    captionPt: 'WorkPaper do seminário UNIFESP — visão geral da pesquisa',
    altText: 'UNIFESP seminar workpaper summarizing the research question, preliminary review workflow, methods, and areas under investigation',
    altTextPt: 'WorkPaper do seminário UNIFESP com pergunta de pesquisa, fluxo preliminar da revisão, métodos e áreas investigadas',
  },
  {
    id: 'operational-excellence-06-research-glossary',
    stem: 'operational-excellence-06-research-glossary',
    caption: 'Research glossary and key concepts',
    captionPt: 'Glossário da pesquisa e conceitos fundamentais',
    altText: 'Research glossary page with searchable concepts, categories, definitions, and their application in the review',
    altTextPt: 'Página do glossário da pesquisa com busca de conceitos, categorias, definições e aplicações na revisão',
  },
  {
    id: 'operational-excellence-07-screening-dashboard-navigation',
    stem: 'operational-excellence-07-screening-dashboard-navigation',
    caption: 'Research platform — screening dashboard navigation',
    captionPt: 'Plataforma de pesquisa — navegação do painel de triagem',
    altText: 'Research platform with its navigation drawer open beside the screening results dashboard',
    altTextPt: 'Plataforma de pesquisa com o menu de navegação aberto ao lado do painel de resultados da triagem',
  },
] as const

const operationalExcellenceGallery = operationalExcellenceSlides.map((slide, index) => {
  const webp = `${assetRoot}WebP/${slide.stem}.webp`
  const png = `${assetRoot}PNG/${slide.stem}.png`
  return {
    id: slide.id,
    image: {
      id: slide.id,
      url: webp,
      path: webp,
      name: slide.caption,
      mimeType: 'image/webp',
      category: 'Projects' as const,
      altText: slide.altText,
      imageType: 'real-screenshot' as const,
      previewUrl: webp,
      thumbnailUrl: webp,
      cardUrl: webp,
      fullUrl: png,
    },
    caption: slide.caption,
    captionPt: slide.captionPt,
    altText: slide.altText,
    altTextPt: slide.altTextPt,
    previewUrl: webp,
    thumbnailUrl: webp,
    cardUrl: webp,
    fullUrl: png,
    downloadName: `${slide.stem}.png`,
    imageClassification: 'real-screenshot' as const,
    order: index + 2,
    sortOrder: index + 2,
    visible: true,
    placement: 'more' as const,
    source: 'more' as const,
  }
})

const coverWebp = `${assetRoot}WebP/operational-excellence-01-research-hero.webp`
const coverPng = `${assetRoot}PNG/operational-excellence-01-research-hero.png`

/** Independent case study for the UNIFESP Operational Excellence research in progress. */
export const operationalExcellenceProject: Project = {
  id: 'operational-excellence',
  slug: 'operational-excellence',
  title: 'Operational Excellence',
  subtitle: 'Quantum Computing & Operational Excellence — Scientific Research',
  category: 'Operational Excellence / Quantitative Research',
  status: 'Research in Progress',
  coverImage: {
    id: 'operational-excellence-01-research-hero',
    url: coverWebp,
    path: coverWebp,
    name: 'Operational Excellence research overview',
    mimeType: 'image/webp',
    category: 'Projects',
    altText: 'Operational Excellence in Quantum Technologies research overview and project hero',
    imageType: 'real-screenshot',
    previewUrl: coverWebp,
    thumbnailUrl: coverWebp,
    cardUrl: coverWebp,
    fullUrl: coverPng,
  },
  imageType: 'real-screenshot',
  description: 'Ongoing UNIFESP research investigating the relationship between operational excellence and quantum technologies, including how operational practices may support quantum technology industrialization and how quantum technologies may affect management models.',
  technologies: ['Structured Literature Review', 'Scopus', 'Web of Science Core Collection', 'Search Equation Design', 'Bibliographic Screening', 'Quantitative Analysis', 'Data Visualization'],
  sections: {
    context: {
      title: 'Research context',
      body: 'Developed for the Operational Excellence course at UNIFESP, this research investigates two directions: how operational excellence practices relate to the development and industrialization of quantum technologies, and how these technologies could influence management models. These are research questions, not established conclusions.',
    },
    overview: [
      'The work is an ongoing structured literature review. It examines operational practices such as Lean, Six Sigma, standardization, quality, repeatability, reliability and scalability in relation to quantum technology development.',
      'A complementary investigation maps organizational maturity, infrastructure, capabilities, governance, ecosystems, innovation and business models. Potential algorithmic applications are treated as context, distinguishing quantum hardware, simulations and quantum-inspired approaches.',
    ],
    approach: [
      'The study defines research questions and structured search equations across Scopus and Web of Science Core Collection.',
      'Scientific records are acquired, compared across bibliographic sources, screened and classified by relevance. The evolving corpus is analyzed quantitatively and summarized through visualizations.',
      'The documented preliminary Scopus workflow began with 506 exported records; 15 duplicates were removed, leaving 491 unique records for staged screening. These counts describe an evolving research process, not final findings.',
    ],
    features: [
      'Structured bibliographic research and search equation design',
      'Acquisition and comparison of records from bibliographic databases',
      'Article screening and relevance classification',
      'Quantitative analysis and visualization of the evolving corpus',
      'Mapping of application areas and research gaps',
    ],
    challenge: [
      'Operational excellence and quantum technologies are often studied in different contexts. The research organizes the literature to examine their relationship without assuming that industrial applications or management transformations have already been demonstrated.',
    ],
    solution: {
      title: 'Research in progress',
      body: 'The current output is a structured and traceable review workflow that supports comparison, screening and quantitative description of the literature. Interpretations and conclusions remain subject to the ongoing research.',
    },
    role: [
      'Research question formulation, search equation construction, acquisition and organization of bibliographic records, comparison of sources, screening, classification, quantitative analysis and visualization.',
    ],
    results: [
      'The work has established a preliminary, documented corpus and staged screening process. It does not claim completed industrial applications, validated impact metrics or final scientific conclusions.',
    ],
    architecture: {
      title: 'Research workflow',
      items: ['Scopus and Web of Science Core Collection', 'Structured search equations', 'Record acquisition and source comparison', 'Deduplication and staged screening', 'Multilabel topical classification', 'Quantitative summaries and visualizations'],
    },
    technologies: [
      'Bibliographic sources: Scopus and Web of Science Core Collection.',
      'Methods: structured literature review, search strategy design, screening, classification and quantitative analysis.',
      'Visualizations summarize the corpus and screening stages; they are descriptive research outputs, not evidence of completed industrial impact.',
    ],
  },
  links: {},
  gallery: operationalExcellenceGallery,
  order: 6,
  sortOrder: 6,
  visible: true,
  placement: 'more',
  caseStudy: true,
  caseEnabled: true,
  translations: {
    'pt-BR': {
      title: 'Operational Excellence',
      subtitle: 'Quantum Computing & Operational Excellence — Scientific Research',
      category: 'Excelência Operacional / Pesquisa Quantitativa',
      status: 'Research in Progress',
      description: 'Pesquisa em desenvolvimento na UNIFESP que investiga a relação entre excelência operacional e tecnologias quânticas, incluindo como práticas operacionais podem apoiar a industrialização dessas tecnologias e como elas podem influenciar modelos de gestão.',
      sections: {
        context: {
          title: 'Contexto da pesquisa',
          body: 'Desenvolvida na disciplina de Excelência Operacional da UNIFESP, a pesquisa investiga duas direções: como práticas de excelência operacional se relacionam ao desenvolvimento e à industrialização de tecnologias quânticas e como essas tecnologias poderiam influenciar modelos de gestão. São perguntas de pesquisa, não conclusões estabelecidas.',
        },
        overview: [
          'O trabalho é uma revisão bibliográfica estruturada em andamento. Examina práticas como Lean, Six Sigma, padronização, qualidade, repetibilidade, confiabilidade e escalabilidade em relação ao desenvolvimento de tecnologias quânticas.',
          'Uma investigação complementar mapeia maturidade organizacional, infraestrutura, capacidades, governança, ecossistemas, inovação e modelos de negócio. Possíveis aplicações algorítmicas são contextualizadas, distinguindo hardware quântico, simulações e abordagens quantum-inspired.',
        ],
        approach: [
          'O estudo define perguntas de pesquisa e equações estruturadas de busca nas bases Scopus e Web of Science Core Collection.',
          'Registros científicos são adquiridos, comparados entre bases bibliográficas, triados e classificados por relevância. O corpus em evolução é analisado quantitativamente e resumido em visualizações.',
          'O fluxo preliminar documentado no Scopus começou com 506 registros exportados; 15 duplicatas foram removidas, restando 491 registros únicos para triagem em etapas. Esses números descrevem um processo de pesquisa em evolução, não resultados finais.',
        ],
        features: [
          'Pesquisa bibliográfica estruturada e construção de equações de busca',
          'Aquisição e comparação de registros de bases bibliográficas',
          'Triagem e classificação de artigos por relevância',
          'Análise quantitativa e visualização do corpus em evolução',
          'Mapeamento de áreas de aplicação e lacunas de pesquisa',
        ],
        challenge: [
          'Excelência operacional e tecnologias quânticas costumam ser estudadas em contextos distintos. A pesquisa organiza a literatura para investigar a relação entre elas sem presumir aplicações industriais ou transformações de gestão já demonstradas.',
        ],
        solution: {
          title: 'Pesquisa em andamento',
          body: 'O resultado atual é um fluxo de revisão estruturado e rastreável para apoiar comparação, triagem e descrição quantitativa da literatura. As interpretações e conclusões permanecem sujeitas à pesquisa em andamento.',
        },
        role: [
          'Formulação da pergunta de pesquisa, construção das equações de busca, aquisição e organização de registros bibliográficos, comparação de fontes, triagem, classificação, análise quantitativa e visualização.',
        ],
        results: [
          'O trabalho estabeleceu um corpus preliminar documentado e um processo de triagem em etapas. Não afirma aplicações industriais concluídas, métricas de impacto validadas ou conclusões científicas finais.',
        ],
        architecture: {
          title: 'Fluxo de pesquisa',
          items: ['Scopus e Web of Science Core Collection', 'Equações de busca estruturadas', 'Aquisição e comparação de registros', 'Deduplicação e triagem em etapas', 'Classificação temática multilabel', 'Sínteses quantitativas e visualizações'],
        },
        technologies: [
          'Bases bibliográficas: Scopus e Web of Science Core Collection.',
          'Métodos: revisão bibliográfica estruturada, estratégia de busca, triagem, classificação e análise quantitativa.',
          'As visualizações sintetizam o corpus e as etapas de triagem; são resultados descritivos de pesquisa, não evidência de impacto industrial concluído.',
        ],
      },
    },
  },
}
