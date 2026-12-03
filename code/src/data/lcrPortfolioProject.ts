import type { Project } from '../domain/models/Project'

export const lcrPortfolioProject: Project = {
  id: 'lcr-portfolio', slug: 'lcr-portfolio', title: 'LCR Portfolio',
  subtitle: 'Human-in-the-Loop AI-Assisted Engineering',
  category: 'Software Architecture / AI Engineering / Portfolio Platform', status: 'Live',
  description: 'A bilingual React and TypeScript portfolio built as a production software system. Its architecture combines human-reviewed AI-assisted development, GitHub Actions CI/CD, isolated automated checks, local public assets, responsive case studies and an explicit separation between public editorial snapshots and private backend operations.',
  technologies: ['React', 'TypeScript', 'Vite', 'GitHub Actions', 'CI/CD', 'Test Isolation', 'Responsive UX', 'Asset Governance', 'Human-in-the-Loop'],
  coverImage: {
    id: 'lcr-portfolio-identity', url: './assets/projects/lcr-portfolio/lcr-portfolio-identity.svg', path: './assets/projects/lcr-portfolio/lcr-portfolio-identity.svg',
    cardUrl: './assets/projects/lcr-portfolio/lcr-portfolio-identity.svg', thumbnailUrl: './assets/projects/lcr-portfolio/lcr-portfolio-identity.svg', fullUrl: './assets/projects/lcr-portfolio/lcr-portfolio-identity.svg',
    name: 'LCR Portfolio visual identity', altText: 'LCR Portfolio visual identity, not a website screenshot', mimeType: 'image/svg+xml', category: 'Projects', imageType: 'illustrative-placeholder',
  },
  sections: {
    overview: ['The LCR Portfolio is a bilingual professional portfolio and a software product in its own right, built to present projects while maintaining a reviewable and maintainable codebase.'],
    challenge: ['A portfolio with galleries, bilingual editorial content, multiple case studies and dynamic administration must remain understandable, responsive and safe to publish as its code and assets evolve.'],
    solution: ['A React/TypeScript application separates domain data, editorial catalogs, public asset paths, page components and integration adapters. AI-assisted development is used within a human-reviewed engineering workflow.'],
    approach: ['The project uses pull requests and GitHub Actions for type checking, isolated tests and production builds. Local, versioned public assets support the portfolio without requiring public galleries to depend on Supabase Storage at runtime.'],
    architecture: { body: 'React / TypeScript / Vite frontend → domain and editorial catalogs → local public assets; GitHub Actions performs validation and deployment. Supabase-backed admin features remain separate from the public snapshots.', items: ['React / TypeScript / Vite', 'GitHub Actions CI/CD', 'Isolated automated tests', 'Local, versioned public assets', 'Bilingual content catalogs', 'Human review of AI-assisted changes'] },
    features: ['Bilingual EN-US and PT-BR content', 'Reusable project-case architecture', 'Demand-driven image loading and galleries', 'Responsive mobile presentation', 'Automated build and deploy workflow', 'Isolated browser and repository checks', 'Human review for AI-assisted implementation'],
    role: ['Designed and implemented the portfolio architecture, editorial catalogs, reusable case-study presentation, asset paths, test isolation and deployment workflow. AI coding tools assist implementation; scope, review and release decisions remain human-controlled.'],
    results: ['A deployed portfolio with versioned case content, project galleries and a repeatable GitHub Actions workflow. This description refers to the currently merged public source; in-progress changes are not represented as deployed.'],
    technologies: ['React', 'TypeScript', 'Vite', 'GitHub Actions', 'Playwright', 'Supabase', 'Human-in-the-Loop'],
  },
  links: {
    liveUrl: 'https://leonardocamargorossato.github.io/LCR-SolutionsArchitecture-IA-Quantum/',
    githubUrl: 'https://github.com/LeonardoCamargoRossato/LCR-SolutionsArchitecture-IA-Quantum',
  },
  gallery: [], order: 4, sortOrder: 4, visible: true, placement: 'more', source: 'more',
  featured: false, caseStudy: true, caseEnabled: true, imageType: 'illustrative-placeholder',
  translations: {
    'pt-BR': {
      title: 'LCR Portfolio', subtitle: 'Engenharia Assistida por IA com Revisão Humana',
      category: 'Arquitetura de Software / Engenharia de IA / Plataforma de Portfólio', status: 'Live',
      description: 'Portfólio bilíngue em React e TypeScript, desenvolvido como um produto de software em produção. Sua arquitetura combina desenvolvimento assistido por IA com revisão humana, CI/CD no GitHub Actions, verificações automatizadas isoladas, assets públicos locais, estudos de caso responsivos e separação explícita entre snapshots editoriais públicos e operações privadas de backend.',
      technologies: ['React', 'TypeScript', 'Vite', 'GitHub Actions', 'CI/CD', 'Isolamento de Testes', 'UX Responsiva', 'Governança de Assets', 'Human-in-the-Loop'],
      sections: {
        overview: ['O LCR Portfolio é um portfólio profissional bilíngue e também um produto de software, desenvolvido para apresentar projetos mantendo uma base de código revisável e sustentável.'],
        challenge: ['Um portfólio com galerias, conteúdo bilíngue, diversos estudos de caso e administração dinâmica precisa continuar compreensível, responsivo e seguro durante a evolução do código e dos assets.'],
        solution: ['Uma aplicação React/TypeScript separa os dados de domínio, catálogos editoriais, caminhos de assets públicos, componentes de página e adaptadores de integração. O desenvolvimento assistido por IA ocorre dentro de um fluxo de engenharia com revisão humana.'],
        approach: ['O projeto utiliza pull requests e GitHub Actions para verificação de tipos, testes isolados e builds de produção. Assets públicos versionados permitem apresentar galerias sem depender do Supabase Storage em tempo de execução.'],
        architecture: { body: 'Frontend React / TypeScript / Vite → domínio e catálogos editoriais → assets públicos locais; GitHub Actions executa validação e deploy. Os recursos administrativos apoiados pelo Supabase permanecem separados dos snapshots públicos.', items: ['React / TypeScript / Vite', 'CI/CD no GitHub Actions', 'Testes automatizados isolados', 'Assets públicos locais e versionados', 'Catálogos bilíngues', 'Revisão humana das mudanças assistidas por IA'] },
        features: ['Conteúdo bilíngue EN-US e PT-BR', 'Arquitetura reutilizável de estudos de caso', 'Carregamento sob demanda e galerias', 'Apresentação responsiva para mobile', 'Build e deploy automatizados', 'Verificações isoladas de navegador e repositório', 'Revisão humana das implementações assistidas por IA'],
        role: ['Concepção e implementação da arquitetura do portfólio, catálogos editoriais, apresentação reutilizável de cases, caminhos de assets, isolamento de testes e fluxo de publicação. Ferramentas de IA apoiam a implementação; escopo, revisão e publicação permanecem sob responsabilidade humana.'],
        results: ['Portfólio publicado com conteúdo de cases versionado, galerias e fluxo repetível no GitHub Actions. A descrição se refere ao código público já incorporado; mudanças em andamento não são apresentadas como publicadas.'],
        technologies: ['React', 'TypeScript', 'Vite', 'GitHub Actions', 'Playwright', 'Supabase', 'Human-in-the-Loop'],
      },
    },
  },
}
