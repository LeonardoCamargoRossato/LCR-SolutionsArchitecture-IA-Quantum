import type { Project } from '../domain/models/Project'

/** Editorial claims are limited to features present in the public repository. */
export const researchHubProject: Project = {
  id: 'lcr-researchhub', slug: 'lcr-researchhub', title: 'LCR ResearchHub',
  subtitle: 'Scientific Data Acquisition & Local Research Workflows',
  category: 'Data Engineering / Scientific Research Software', status: 'Live',
  description: 'A local research application built with Python and FastAPI. Its current public implementation connects to Scopus and Web of Science, validates API credentials, surfaces provider quota errors, records acquisition metadata and exports per-source CSV/XLSX files with a research manifest. It focuses on acquiring and exporting source records; it does not perform scientific analysis or use AI.',
  technologies: ['Python', 'FastAPI', 'Scopus API', 'Web of Science API', 'SQLite', 'CSV / XLSX', 'Local-first execution'],
  coverImage: {
    id: 'lcr-researchhub-identity', url: './assets/projects/lcr-researchhub/lcr-researchhub-identity.svg', path: './assets/projects/lcr-researchhub/lcr-researchhub-identity.svg',
    cardUrl: './assets/projects/lcr-researchhub/lcr-researchhub-identity.svg', thumbnailUrl: './assets/projects/lcr-researchhub/lcr-researchhub-identity.svg', fullUrl: './assets/projects/lcr-researchhub/lcr-researchhub-identity.svg',
    name: 'LCR ResearchHub visual identity', altText: 'LCR ResearchHub visual identity, not an application screenshot', mimeType: 'image/svg+xml', category: 'Projects', imageType: 'illustrative-placeholder',
  },
  sections: {
    overview: [
      'LCR ResearchHub prepares a research query, runs it locally against supported official scholarly database APIs and exports the returned records for the researcher.',
      'The current public source contains Scopus and Web of Science providers. API access depends on valid credentials and the access granted by each provider.',
    ],
    challenge: ['Researchers need a repeatable local workflow for preparing searches, accessing scholarly records and retaining source-level acquisition details without treating acquisition as scientific analysis.'],
    solution: ['A FastAPI local runtime coordinates configured providers, stores research history, captures returned records and exports CSV/XLSX workbooks plus a manifest and acquisition report.'],
    approach: ['The provider layer isolates database-specific requests and record mapping. The application reports provider authentication or quota failures and records retrieval and abstract-enrichment metadata where available.'],
    architecture: { body: 'Local React frontend → FastAPI runtime → Scopus / Web of Science provider adapters → local research history → per-source CSV/XLSX exports and acquisition manifest.', items: ['Python / FastAPI', 'Scopus API', 'Web of Science API', 'Local SQLite history', 'CSV / XLSX export'] },
    features: ['Local execution with FastAPI', 'Scopus and Web of Science API adapters', 'Credential configuration and validation', 'Provider-level quota errors surfaced', 'Research history stored locally', 'Per-source CSV and XLSX export', 'Acquisition manifest and report'],
    role: ['Designed and implemented the local application architecture, provider adapters, query execution, acquisition records and export workflow.'],
    results: ['A runnable local workflow that keeps source acquisition and its traceability separate from downstream scientific analysis. No artificial-intelligence processing or scientific conclusions are produced by the application.'],
    technologies: ['Python', 'FastAPI', 'Scopus API', 'Web of Science API', 'SQLite', 'CSV', 'XLSX'],
  },
  links: {
    liveUrl: 'https://leonardocamargorossato.github.io/LCR-ResearchHub/',
    githubUrl: 'https://github.com/LeonardoCamargoRossato/LCR-ResearchHub',
  },
  gallery: [], order: 3, sortOrder: 3, visible: true, placement: 'more', source: 'more',
  featured: false, caseStudy: true, caseEnabled: true, imageType: 'illustrative-placeholder',
  translations: {
    'pt-BR': {
      title: 'LCR ResearchHub', subtitle: 'Aquisição de Dados Científicos e Fluxos Locais de Pesquisa',
      category: 'Engenharia de Dados / Software de Pesquisa Científica', status: 'Live',
      description: 'Aplicação local de pesquisa desenvolvida com Python e FastAPI. A implementação pública atual conecta Scopus e Web of Science, valida credenciais de API, informa limites de cota dos provedores, registra metadados de aquisição e exporta CSV/XLSX por base com manifesto da pesquisa. O foco é aquisição e exportação de registros; a aplicação não realiza análise científica nem utiliza IA.',
      technologies: ['Python', 'FastAPI', 'API Scopus', 'API Web of Science', 'SQLite', 'CSV / XLSX', 'Execução local'],
      sections: {
        overview: ['O LCR ResearchHub prepara uma consulta, executa a busca localmente nas APIs oficiais de bases acadêmicas suportadas e exporta os registros retornados.', 'O código público atual possui provedores para Scopus e Web of Science. O acesso depende de credenciais válidas e das permissões concedidas por cada provedor.'],
        challenge: ['Pesquisadores precisam de um fluxo local e reproduzível para preparar buscas, acessar registros acadêmicos e preservar detalhes de aquisição por fonte, sem confundir aquisição com análise científica.'],
        solution: ['Um runtime FastAPI local coordena os provedores configurados, mantém o histórico de pesquisas, registra os resultados retornados e exporta arquivos CSV/XLSX, manifesto e relatório de aquisição.'],
        approach: ['A camada de provedores isola as requisições e o mapeamento de registros específicos de cada base. A aplicação informa falhas de autenticação ou cota e registra metadados de recuperação e complementação de abstracts quando disponíveis.'],
        architecture: { body: 'Frontend local React → runtime FastAPI → adaptadores Scopus / Web of Science → histórico local → exportações CSV/XLSX por base e manifesto de aquisição.', items: ['Python / FastAPI', 'API Scopus', 'API Web of Science', 'Histórico SQLite local', 'Exportação CSV / XLSX'] },
        features: ['Execução local com FastAPI', 'Adaptadores para APIs Scopus e Web of Science', 'Configuração e validação de credenciais', 'Limites de cota informados por provedor', 'Histórico local de pesquisas', 'Exportações CSV e XLSX por base', 'Manifesto e relatório de aquisição'],
        role: ['Concepção e implementação da arquitetura local, adaptadores de provedores, execução de consultas, registro da aquisição e fluxo de exportação.'],
        results: ['Um fluxo local executável que separa a aquisição das fontes e sua rastreabilidade da análise científica posterior. A aplicação não produz processamento por inteligência artificial nem conclusões científicas.'],
        technologies: ['Python', 'FastAPI', 'API Scopus', 'API Web of Science', 'SQLite', 'CSV', 'XLSX'],
      },
    },
  },
}
