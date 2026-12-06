import type { Locale } from '../i18n/types'

export type FotonComponent = {
  id: string
  name: string
  type: string
  problem: string
  features: string[]
  technologies: string[]
  publicUrl?: string
  repositoryUrl?: string
  internalCase?: string
  private?: boolean
  publicWebsite?: boolean
  imagePaths: string[]
}

const assetBase = import.meta.env.BASE_URL.replace(/\/?$/, '/')
const ecosystemImages = {
  hub: [assetBase + 'assets/projects/foton-hub/WebP/1789395184532-2e274ccc-e2ad-4c41-b7b8-a795f181f84b-FotonHub_CapaCard.webp'],
  institute: [
    assetBase + 'projects/foton-ecosystem/instituto-foton-foundation.webp',
    assetBase + 'projects/foton-ecosystem/instituto-foton-home.webp',
    assetBase + 'projects/foton-ecosystem/instituto-foton-quantum-manifesto.webp',
  ],
  researchHub: [assetBase + 'projects/foton-ecosystem/lcr-researchhub-databases.webp'],
  researchFlow: [assetBase + 'projects/foton-ecosystem/researchflow-foton-login.webp'],
}

export const fotonEcosystemContent: Record<Locale, { label: string; intro: string; identityLabel: string; components: FotonComponent[] }> = {
  'en-US': {
    label: 'THE TECHNOLOGY ECOSYSTEM',
    intro: 'Four complementary products address institutional operations, public communication, research acquisition and research governance. Each remains an independent application; the diagram does not imply automatic integrations between them.',
    identityLabel: 'Project image',
    components: [
      {
        id: 'hub', name: 'Foton Hub', type: 'Enterprise Platform',
        problem: 'A private institutional workspace for governance, documents, resources, data and internal processes.',
        features: ['Institutional governance', 'Document and resource organization', 'Microsoft 365 integration', 'Workflow automation'],
        technologies: ['SPFx', 'React', 'TypeScript', 'Microsoft 365', 'SharePoint', 'APIs'], private: true, imagePaths: ecosystemImages.hub,
      },
      {
        id: 'website', name: 'Instituto Foton', type: 'Institutional Website',
        problem: 'A public portal for scientific and institutional communication.',
        features: ['Responsive frontend', 'Content architecture', 'Asset management', 'Performance and maintenance'],
        technologies: ['React', 'Vite', 'Frontend development'], publicWebsite: true, imagePaths: ecosystemImages.institute,
        publicUrl: 'https://institutofoton.org/', repositoryUrl: 'https://github.com/LeonardoCamargoRossato/InstitutoFoton.org',
      },
      {
        id: 'researchhub', name: 'LCR ResearchHub', type: 'Scientific Data Acquisition',
        problem: 'A local application for preparing research and collecting records through supported official database APIs.',
        features: ['Scopus and Web of Science connectors', 'Credential validation', 'Quota errors surfaced to the user', 'Per-source CSV/XLSX export and acquisition reports'],
        technologies: ['Python', 'FastAPI', 'Official APIs', 'CSV / XLSX'], private: true, imagePaths: ecosystemImages.researchHub,
        internalCase: 'lcr-researchhub',
      },
      {
        id: 'researchflow', name: 'ResearchFlow Foton', type: 'Research Activity Management',
        problem: 'A governed workspace for researchers, laboratories, reports and access requests.',
        features: ['Researcher and laboratory roles', 'Scoped access and activity reports', 'Audio recording and transcript management', 'Google OAuth and institutional membership'],
        technologies: ['React', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'Row Level Security'], private: true, imagePaths: ecosystemImages.researchFlow,

      },
    ],
  },
  'pt-BR': {
    label: 'O ECOSSISTEMA TECNOLÓGICO',
    intro: 'Quatro produtos complementares atendem às operações institucionais, comunicação pública, aquisição para pesquisa e governança de atividades científicas. Cada um permanece uma aplicação independente; a apresentação não implica integrações automáticas entre eles.',
    identityLabel: 'Imagem do projeto',
    components: [
      {
        id: 'hub', name: 'Foton Hub', type: 'Plataforma Corporativa',
        problem: 'Ambiente institucional privado para governança, documentos, recursos, dados e processos internos.',
        features: ['Governança institucional', 'Organização de documentos e recursos', 'Integração com Microsoft 365', 'Automação de fluxos'],
        technologies: ['SPFx', 'React', 'TypeScript', 'Microsoft 365', 'SharePoint', 'APIs'], private: true, imagePaths: ecosystemImages.hub,
      },
      {
        id: 'website', name: 'Instituto Foton', type: 'Site Institucional',
        problem: 'Portal público de comunicação científica e institucional.',
        features: ['Frontend responsivo', 'Arquitetura de conteúdo', 'Gestão de assets', 'Performance e manutenção'],
        technologies: ['React', 'Vite', 'Desenvolvimento frontend'], publicWebsite: true, imagePaths: ecosystemImages.institute,
        publicUrl: 'https://institutofoton.org/', repositoryUrl: 'https://github.com/LeonardoCamargoRossato/InstitutoFoton.org',
      },
      {
        id: 'researchhub', name: 'LCR ResearchHub', type: 'Aquisição de Dados Científicos',
        problem: 'Aplicação local para preparar pesquisas e coletar registros por meio de APIs oficiais de bases atualmente suportadas.',
        features: ['Conectores Scopus e Web of Science', 'Validação de credenciais', 'Erros de cota informados ao usuário', 'Exportação CSV/XLSX por base e relatórios de aquisição'],
        technologies: ['Python', 'FastAPI', 'APIs oficiais', 'CSV / XLSX'], private: true, imagePaths: ecosystemImages.researchHub,
        publicUrl: 'https://leonardocamargorossato.github.io/LCR-ResearchHub/', internalCase: 'lcr-researchhub',
      },
      {
        id: 'researchflow', name: 'ResearchFlow Foton', type: 'Gestão de Atividades de Pesquisa',
        problem: 'Ambiente com governança para pesquisadores, laboratórios, relatórios e solicitações de acesso.',
        features: ['Papéis de pesquisadores e laboratórios', 'Acesso escopado e relatórios de atividades', 'Gravação de áudio e gestão de transcrições', 'Google OAuth e vínculo institucional'],
        technologies: ['React', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'Row Level Security'], private: true, imagePaths: ecosystemImages.researchFlow,
        publicUrl: 'https://leonardocamargorossato.github.io/ResearchFlow-Foton/',
      },
    ],
  },
}

export const selectedCaseEditorial = {
  'foton-hub': {
    title: 'Foton Technology Ecosystem',
    subtitle: 'Enterprise Architecture, Research Systems & Technology Leadership',
    category: 'Enterprise Architecture / Research Systems / Technology Leadership',
    status: 'Private Platform' as const,
    description: 'As Volunteer Chief Technology Officer at Instituto Foton, I designed and developed a technology ecosystem integrating enterprise software, institutional governance, scientific research tools and digital communication platforms. My work spans systems architecture, software development, data acquisition, application integration, workflow automation and technology management, from initial requirements to deployment.',
    technologies: ['React', 'TypeScript', 'SPFx', 'Microsoft 365', 'SharePoint', 'APIs', 'Power Automate', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL'],
    sections: {
      role: ['Volunteer Chief Technology Officer (CTO) — Instituto Foton, a nonprofit scientific organization. This is distinct from the separate President & Co-Founder (Volunteer) role in the professional history.'],
      overview: ['The Foton Technology Ecosystem brings together an enterprise platform, an institutional website, a scientific data-acquisition application and a research activity-management platform.', 'The four products address different institutional needs and remain independent applications.'],
      challenge: ['Scientific institutions need coordinated technology for internal governance, public communication, research data acquisition and responsible management of research activities, while preserving the access boundaries of each application.'],
      solution: ['A set of purpose-built applications spanning institutional operations, scientific communication, research acquisition and activity governance. Public components are linked below; Foton Hub is a private platform.'],
      approach: { title: 'Architecture, implementation & technology leadership', body: 'Work spans systems architecture, software development, data acquisition, application integration, workflow automation and technology management, from requirements definition to deployment.' },
      results: ['A modular technology ecosystem that presents distinct institutional capabilities without asserting undocumented automatic integrations.'],
    },
    translations: {
      'pt-BR': {
        title: 'Foton Technology Ecosystem',
        subtitle: 'Arquitetura Corporativa, Sistemas de Pesquisa e Liderança Tecnológica',
        category: 'Arquitetura Corporativa / Sistemas de Pesquisa / Liderança Tecnológica',
        status: 'Private Platform' as const,
        description: 'Como Diretor de Tecnologia (CTO voluntário) do Instituto Foton, concebi e desenvolvi um ecossistema tecnológico que integra software corporativo, governança institucional, ferramentas de pesquisa científica e plataformas de comunicação digital. Minha atuação abrange arquitetura de sistemas, desenvolvimento de software, aquisição de dados, integração de aplicações, automação de fluxos de trabalho e gestão tecnológica, desde a definição dos requisitos até a publicação.',
        technologies: ['React', 'TypeScript', 'SPFx', 'Microsoft 365', 'SharePoint', 'APIs', 'Power Automate', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL'],
        sections: {
          role: ['Diretor de Tecnologia (CTO voluntário) — Instituto Foton, organização científica sem fins lucrativos. Esta atuação é distinta do cargo de Presidente e Cofundador (voluntário), apresentado separadamente no histórico profissional.'],
          overview: ['O Foton Technology Ecosystem reúne uma plataforma corporativa, um site institucional, uma aplicação de aquisição de dados científicos e uma plataforma de gestão das atividades de pesquisa.', 'Os quatro produtos atendem a necessidades diferentes e permanecem como aplicações independentes.'],
          challenge: ['Instituições científicas precisam de tecnologia para governança interna, comunicação pública, aquisição de dados de pesquisa e gestão responsável das atividades científicas, respeitando os limites de acesso de cada aplicação.'],
          solution: ['Um conjunto de aplicações desenvolvidas para operações institucionais, comunicação científica, aquisição de dados e governança de atividades. Os componentes públicos estão ligados abaixo; o Foton Hub é uma plataforma privada.'],
          approach: { title: 'Arquitetura, implementação e liderança tecnológica', body: 'A atuação abrange arquitetura de sistemas, desenvolvimento de software, aquisição de dados, integração de aplicações, automação de fluxos de trabalho e gestão tecnológica, da definição dos requisitos até a publicação.' },
          results: ['Um ecossistema tecnológico modular que apresenta capacidades institucionais distintas sem afirmar integrações automáticas não documentadas.'],
        },
      },
    },
  },
  'cities-comparing': {
    title: 'Cities Comparison',
    subtitle: 'Data Engineering, Quantitative Analysis & Interactive Comparison',
    category: 'Data Engineering / Quantitative Research',
    status: 'Research Software' as const,
    description: 'Research software originating in MSc research in Physics and Econophysics at UFRGS, combining data engineering, ETL, statistical analysis, mathematical optimization, clustering and interactive comparative visualization.',
    technologies: ['Python', 'ETL', 'Pandas', 'Streamlit', 'Jupyter', 'Statistical Analysis', 'Optimization', 'Clustering', 'Plotly', 'Data Engineering'],
    sections: {
      overview: ['Cities Comparison is research software derived from MSc research in Physics and Econophysics at UFRGS. It combines data engineering, quantitative and statistical methods, optimization, clustering and interactive visualization.'],
      approach: ['The research process includes data engineering, ETL, quantitative and statistical analysis, optimization, clustering and interactive visualization. The work emphasizes reproducibility and preserves the academic provenance of the project.'],
      context: { title: 'Academic origin', body: 'Developed from the MSc research in Physics and Econophysics at the Federal University of Rio Grande do Sul (UFRGS).' },
    },
    translations: {
      'pt-BR': {
        title: 'Cities Comparison',
        subtitle: 'Engenharia de Dados, Análise Quantitativa e Comparação Interativa',
        category: 'Engenharia de Dados / Pesquisa Quantitativa',
        status: 'Research Software' as const,
        description: 'Software de pesquisa originado no mestrado em Física e Econofísica na UFRGS, combinando engenharia de dados, ETL, análise estatística, otimização matemática, clustering e visualização comparativa interativa.',
        technologies: ['Python', 'ETL', 'Pandas', 'Streamlit', 'Jupyter', 'Análise Estatística', 'Otimização', 'Clustering', 'Plotly', 'Engenharia de Dados'],
        sections: {
          overview: ['Cities Comparison é um software de pesquisa derivado do mestrado em Física e Econofísica na UFRGS. Combina engenharia de dados, métodos quantitativos e estatísticos, otimização, clustering e visualização interativa.'],
          approach: ['O fluxo de pesquisa envolve engenharia de dados, ETL, análise quantitativa e estatística, otimização, clustering e visualização interativa. O trabalho prioriza reprodutibilidade e preserva a origem acadêmica do projeto.'],
          context: { title: 'Origem acadêmica', body: 'Desenvolvido a partir da pesquisa de mestrado em Física e Econofísica na Universidade Federal do Rio Grande do Sul (UFRGS).' },
        },
      },
    },
  },
}

export function applySelectedCaseEditorial(project: import('../domain/models/Project').Project) {
  const editorial = selectedCaseEditorial[project.slug as keyof typeof selectedCaseEditorial]
  if (!editorial) return project
  return {
    ...project,
    ...editorial,
    links: { ...project.links },
    sections: { ...project.sections, ...editorial.sections },
    translations: {
      ...project.translations,
      ...('translations' in editorial ? editorial.translations : {}),
      'pt-BR': {
        ...project.translations?.['pt-BR'],
        ...editorial.translations?.['pt-BR'],
        sections: { ...project.translations?.['pt-BR']?.sections, ...editorial.translations?.['pt-BR']?.sections },
      },
    },
  }
}
