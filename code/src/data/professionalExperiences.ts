import type { Experience } from '../domain/models/About'
import type { Locale } from '../i18n/types'
import { experienceMedia, proNextMedia, type Related } from './experienceMedia'
export type ProfessionalExperience = Experience & {
  institution: string; affiliation?: string; duration?: string; ongoing?: boolean;
  commitment?: string; coursework?: string; logo?: string; tone: 'pronext' | 'foton' | 'neutral';
  skills: string[]; related: Related[]; summary?: string
}
const asset = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'assets/institutions/svg/'

// Author-supplied LinkedIn editorial document (December 2026).
// December 6: author supplied the public LinkedIn screenshots and approved illustrative media.
const proNextDescription = {
  'en-US': [
    'Developed end-to-end enterprise applications, automated workflows, and governance solutions within the Microsoft Power Platform ecosystem.',
    'Built business applications using Power Apps and Power Fx, integrating user interfaces, business logic, automated workflows, data processing, and Dataverse databases.',
    'Designed and implemented automation pipelines using Power Automate, SharePoint, and Dataverse, including data engineering, system integrations, and CRUD operations.',
    'Developed and improved an AI agent using Microsoft Copilot and Power Automate for visual document interpretation, information extraction, and analysis of invoices and form fields.',
    'Designed and tested Power Platform governance solutions involving DEV/PROD environments, automated access approvals, Microsoft Entra ID security groups, and role-based access control.',
    'Contributed to technical development standards, application lifecycle management (ALM), software maintainability, security, and governance documentation.',
    'Developed a bilingual interactive application for Power Platform best practices, incorporating educational content and quizzes.',
    'Participated in on-site assessments, requirements gathering, and meetings with international clients.',
    'Supported digital transformation initiatives across multinational companies, industrial sectors, and innovation organizations, including Instituto Foton.',
    'Explored hybrid software architectures combining SharePoint Framework (SPFx) and React.',
  ],
  'pt-BR': [
    'Desenvolvi aplicações empresariais end-to-end, fluxos automatizados e soluções de governança no ecossistema Microsoft Power Platform.',
    'Construí aplicações com Power Apps e Power Fx, integrando interfaces, lógica de negócios, fluxos automatizados, processamento de dados e bancos Dataverse.',
    'Projetei e implementei pipelines de automação com Power Automate, SharePoint e Dataverse, incluindo engenharia de dados, integração de sistemas e operações CRUD.',
    'Desenvolvi e aprimorei um agente de IA com Microsoft Copilot e Power Automate para interpretação visual de documentos, extração de informações e análise de faturas e campos de formulários.',
    'Projetei e testei governança Power Platform com ambientes DEV/PROD, aprovações de acesso, grupos de segurança Microsoft Entra ID e controle de acesso baseado em papéis.',
    'Contribuí para padrões de desenvolvimento, gestão do ciclo de vida de aplicações (ALM), manutenção, segurança e documentação de governança.',
    'Desenvolvi uma aplicação interativa bilíngue de boas práticas Power Platform, com conteúdo educacional e quizzes.',
    'Participei de avaliações presenciais, levantamento de requisitos e reuniões com clientes internacionais.',
    'Apoiei iniciativas de transformação digital em empresas multinacionais, setores industriais e organizações de inovação, incluindo o Instituto Foton.',
    'Explorei arquiteturas híbridas de software combinando SharePoint Framework (SPFx) e React.',
  ],
}
const proNextRelated: Record<Locale, Related[]> = {
  'en-US': [
    { title: 'Intelligent Document Processing | AI Agent', description: 'Developed and improved an AI agent using Microsoft Copilot and Power Automate to interpret invoice and form images and extract structured information for an international company headquartered in Switzerland.' },
    { title: 'End-to-End Enterprise Application | Power Platform', description: 'Built business applications integrating Power Apps, Power Fx, Power Automate, Dataverse, and SharePoint, connecting user interfaces, business logic, workflows, and data management.' },
    { title: 'Enterprise Workflow Automation | Power Automate', description: 'Designed and implemented automation pipelines connecting business applications, approval workflows, data processing, and enterprise data sources using Power Automate, SharePoint, and Dataverse.' },
    { title: 'Power Platform Governance | Security & ALM', description: 'Designed and tested governance solutions for DEV and PROD environments, including access approvals, Microsoft Entra ID security groups, role-based access control, and application lifecycle management practices.' },
    { title: 'Power Platform Best Practices | Bilingual Learning App', description: 'Developed a bilingual interactive application using Power Apps and Power Fx, combining educational content, low-code development guidelines, and quizzes to support best practices for a multinational consulting and auditing company originally headquartered in Brazil.' },
  ],
  'pt-BR': [
    { title: 'Intelligent Document Processing | AI Agent', description: 'Desenvolvimento e aprimoramento de agente de IA com Microsoft Copilot e Power Automate para interpretar imagens de faturas e formulários e extrair informações estruturadas para uma empresa internacional sediada na Suíça.' },
    { title: 'End-to-End Enterprise Application | Power Platform', description: 'Aplicações empresariais integrando Power Apps, Power Fx, Power Automate, Dataverse e SharePoint, conectando interfaces, lógica, fluxos e gestão de dados.' },
    { title: 'Enterprise Workflow Automation | Power Automate', description: 'Pipelines de automação conectando aplicações, aprovações, processamento e fontes corporativas de dados com Power Automate, SharePoint e Dataverse.' },
    { title: 'Power Platform Governance | Security & ALM', description: 'Governança DEV/PROD, aprovações de acesso, grupos Microsoft Entra ID, controle de acesso baseado em papéis e práticas de ALM.' },
    { title: 'Power Platform Best Practices | Bilingual Learning App', description: 'Aplicação interativa bilíngue com Power Apps e Power Fx, conteúdo educacional, boas práticas low-code e quizzes para uma multinacional de consultoria e auditoria originalmente sediada no Brasil.' },
  ],
}

export function professionalExperiences(rows: Experience[] | undefined, locale: Locale): ProfessionalExperience[] {
  const pt = locale === 'pt-BR'
  const existing = Array.isArray(rows) ? rows : []
  const defaults = (id: string, order: number): Experience => existing.find(row => row.id === id) ?? { id, order, title: '', organization: '', period: '', description: '' }
  const neutral = (row: Experience): ProfessionalExperience => ({
    ...row, institution: row.id === 'ufrgs' ? 'UFRGS' : row.id === 'ufsm' ? 'UFSM' : row.organization, tone: 'neutral', skills: [], related: experienceMedia(row.id,locale),
    ...(row.id === 'ufrgs' ? { logo: asset + 'ufrgs.svg', organizationUrl: 'https://www.ufrgs.br/' } : row.id === 'ufsm' ? { organizationUrl: 'https://www.ufsm.br/',
      title: pt ? 'Bacharel em Física — Física Computacional e Matéria Condensada' : 'BSc in Physics — Computational Physics & Condensed Matter',
      period: pt ? 'mar. 2020 – ago. 2022' : 'Mar 2020 – Aug 2022',
      description: (pt ? 'Bacharelado em Física com foco em física computacional, modelagem matemática, métodos numéricos e computação científica.\n\nPesquisa de graduação em modelagem computacional, otimização combinatória e desempenho de código em Fortran, incluindo abordagens numéricas para equações diferenciais parciais e sistemas físicos complexos.\n\nDesenvolvimento de algoritmos, resolução de problemas matemáticos, simulações e programação científica.' : 'BSc in Physics with a focus on computational physics, mathematical modeling, numerical methods and scientific computing.\n\nUndergraduate research focused on computational modeling, combinatorial optimization and code performance optimization using Fortran, including numerical approaches to partial differential equations and complex physical systems.\n\nDeveloped a strong foundation in algorithm development, mathematical problem-solving, computational simulations and scientific programming.') + '\n\n' + row.description,
      skills: pt ? ['Modelagem computacional','Matemática aplicada','Otimização combinatória','Computação científica','Fortran e Shell'] : ['Computational Modeling','Applied Mathematics','Combinatorial Optimization','Scientific Computing','Fortran & Shell Script'] } : {}),
    ...(row.id === 'ufrgs' ? { period: pt ? 'nov. 2022 – mai. 2025' : 'Nov 2022 – May 2025', duration: pt ? '2 anos e 7 meses' : '2 years 7 months' } : {}),
    affiliation: ['ufsm','ufrgs'].includes(row.id) ? (pt ? 'Pesquisa acadêmica' : 'Academic research') : row.id === 'quantum-leagues' ? (pt ? 'Voluntariado' : 'Volunteer') : undefined,
  })
  const pronext: ProfessionalExperience = {
    ...defaults('pronext', 1), id: 'pronext', order: 1, institution: 'ProNext', organization: 'ProNext',
    organizationUrl: 'https://pronext.solutions/pt-br', logo: asset + 'pronext.svg',
    title: pt ? 'Estagiário em Desenvolvimento de Software e Automação Empresarial' : 'Software Development & Enterprise Automation Intern',
    affiliation: pt ? 'Estágio · Remoto' : 'Internship · Remote',
    period: pt ? 'mar. 2026 – dez. 2026' : 'Mar 2026 – Dec 2026', duration: pt ? '10 meses' : '10 months',
    description: proNextDescription[locale].join('\n\n') + '\n\nTechnologies & Competencies: Power Apps - Power Fx - Power Automate - Dataverse - SharePoint - Microsoft Copilot - Entra ID - AI Agents - Intelligent Document Processing - Data Engineering - APIs - SPFx - React - CRUD - RBAC - ALM - Power Platform Governance',
    summary: proNextDescription[locale].slice(0, 3).join('\n\n') + '\n\n' + (pt ? 'Também desenvolvi um agente Copilot integrado ao Power Automate e participei de iniciativas corporativas com clientes nacionais e internacionais.' : 'Also developed a Copilot agent integrated with Power Automate and participated in enterprise initiatives with Brazilian and international clients.'),
    tone: 'pronext', skills: pt ? ['Inteligência artificial','Desenvolvimento de software','Microsoft Power Automate','Microsoft Power Platform','Engenharia de dados'] : ['Artificial Intelligence','Software Development','Microsoft Power Automate','Microsoft Power Platform','Data Engineering'], related: proNextMedia(proNextRelated[locale]),
  }
  const ita: ProfessionalExperience = {
    ...defaults('ita', 2), id: 'ita', order: 2, institution: 'ITA', organization: pt ? 'Instituto Tecnológico de Aeronáutica (ITA)' : 'Aeronautics Institute of Technology (ITA)',
    title: pt ? 'Pesquisador de Doutorado — Engenharia Eletrônica e Computação' : 'PhD Researcher — Electronic Engineering & Computing',
    period: pt ? 'mar. 2026 – atual' : 'Mar 2026 – Present', ongoing: true,
    affiliation: pt ? 'Pesquisa de doutorado' : 'Doctoral research',
    coursework: pt ? 'Todas as disciplinas concluídas' : 'All coursework completed',
    commitment: pt ? 'Somente pesquisa · 2 finais de semana/mês' : 'Research only · 2 weekends/month',
    description: defaults('ita', 2).description || (pt ? 'Pesquisa em navegação autônoma sem GNSS e integração de sensores clássicos e quânticos.' : 'Research in GNSS-denied autonomous navigation and integration of classical and quantum sensors.'),
    tone: 'neutral', organizationUrl: 'https://www.ita.br/', logo: asset + 'ita.svg', skills: [], related: experienceMedia('ita',locale),
  }
  const foton: ProfessionalExperience = {
    ...defaults('foton', 3), id: 'foton-cto', order: 3, institution: 'Instituto Foton', organization: 'Instituto Foton',
    organizationUrl: 'https://ictqfoton.org/',
    title: pt ? 'Líder de Tecnologia / Presidente e Cofundador' : 'Tech Lead / President & Co-Founder',
    period: pt ? 'Presidência: 2024–2026' : 'Presidency: 2024–2026',
    affiliation: pt ? 'VOLUNTÁRIO' : 'VOLUNTEER', ongoing: true,
    commitment: pt ? 'Voluntário · 2 finais de semana/mês' : 'Volunteer · 2 weekends/month',
    description: pt ? "Liderança em desenvolvimento tecnológico, engenharia de software, P&D e estratégia institucional no Instituto Foton, organização sem fins lucrativos dedicada a tecnologias quânticas e emergentes.\n\nEngenharia de Software e Desenvolvimento Tecnológico\n\n• Site do Instituto Foton — Concepção, desenvolvimento e publicação do site institucional, integrando laboratórios, iniciativas de inovação, parcerias, notícias e conteúdo multilíngue.\n\n• Foton Hub — Arquitetura e desenvolvimento de plataforma de gestão institucional integrando governança, gestão documental, automação e gestão de dados com React, TypeScript, SPFx e Microsoft 365. (Plataforma privada.)\n\n• ResearchFlow Foton — Desenvolvimento em andamento de plataforma segura de gestão de pesquisa, integrando laboratórios, relatórios, gravações de áudio, controle de acesso baseado em papéis e dashboards com React, TypeScript, Supabase e PostgreSQL.\n\n• LCR Research Hub — Desenvolvimento em andamento de plataforma de aquisição de dados científicos, integrando APIs acadêmicas, recuperação automatizada, extração de metadados e exportação bibliográfica.\n\nLiderança, Pesquisa e Inovação\n\n• Liderança de iniciativas multidisciplinares em IA aplicada, computação quântica, engenharia de software e tecnologias emergentes.\n\n• Estabelecimento de fluxos de desenvolvimento envolvendo requisitos, arquitetura, implementação, testes, segurança e publicação.\n\n• Participação em mais de 400 reuniões estratégicas com executivos, representantes governamentais, universidades e ecossistemas de inovação nas cinco macrorregiões do Brasil.\n\n• Fomento de parcerias institucionais, pesquisa aplicada, transferência tecnológica e inovação.\n\nTecnologias: Python · React · TypeScript · SPFx · Microsoft 365 · Supabase · PostgreSQL · REST APIs · IA Aplicada · Engenharia de Dados · Arquitetura de Software · Computação Quântica\n\nMandato presidencial em encerramento em 2026, com continuidade da atuação tecnológica voluntária." : "Lead technology development, software engineering, R&D, and institutional strategy at Instituto Foton, a nonprofit dedicated to quantum and emerging technologies.\n\nSoftware Engineering & Technology Development\n\n• Instituto Foton Website — Designed, developed, and deployed the institutional website, integrating research laboratories, innovation initiatives, partnerships, news, and multilingual content.\n\n• Foton Hub — Architected and developed an institutional management platform integrating governance, document management, automation, and data management using React, TypeScript, SPFx, and Microsoft 365. (Private Platform.)\n\n• ResearchFlow Foton — Currently developing a secure research management platform integrating laboratory management, researcher reports, audio recordings, role-based access control, and dashboards using React, TypeScript, Supabase, and PostgreSQL.\n\n• LCR Research Hub — Currently developing a scientific data acquisition platform integrating academic database APIs, automated data retrieval, metadata extraction, and bibliographic data export.\n\nLeadership, Research & Innovation\n\n• Lead multidisciplinary initiatives involving applied AI, quantum computing, software engineering, and emerging technologies.\n\n• Establish development workflows covering requirements, architecture, implementation, testing, security, and deployment.\n\n• Engaged in 400+ strategic meetings with executives, government representatives, universities, and innovation ecosystems across Brazil's five macro-regions.\n\n• Foster institutional partnerships, applied research, technology transfer, and innovation.\n\nTechnologies: Python · React · TypeScript · SPFx · Microsoft 365 · Supabase · PostgreSQL · REST APIs · Applied AI · Data Engineering · Software Architecture · Quantum Computing\n\nThe presidential term is concluding in 2026, with continuing volunteer technology work.",
    summary: pt ? 'Liderança em desenvolvimento tecnológico, engenharia de software, P&D e estratégia institucional. Mandato presidencial em encerramento em 2026, com continuidade da atuação tecnológica voluntária.' : 'Lead technology development, software engineering, R&D, and institutional strategy at Instituto Foton. The presidential term is concluding in 2026, with continuing volunteer technology work.',
    tone: 'foton', logo: asset + 'instituto-foton.svg',
    skills: pt ? ['Liderança em tecnologia','Gestão de projetos','Desenvolvimento de software','Tecnologias Quânticas','Inteligência artificial'] : ['Technology Leadership','Project Management','Software Development','Quantum Technologies','Artificial Intelligence'],
    related: experienceMedia('foton-cto',locale),
  }
  // LinkedIn screenshot identifies the national movement as LACQ Feynman.
  const others = existing.filter(row => !['pronext','ita','foton','foton-cto','lacq-feynman'].includes(row.id)).map(neutral).sort((a,b) => a.order-b.order)
  const lacq = others.find(row => row.id === 'quantum-leagues')
  if (lacq) Object.assign(lacq, {
    institution: 'LACQ Feynman', organization: 'LACQ Feynman', logo: asset + 'lacq-feynman.svg',
    title: pt ? 'Cofundador e VP | LACQ — Movimento Brasileiro de Ligas Acadêmicas de Computação Quântica (Voluntário)' : 'Co-Founder & VP | LACQ - Brazilian Quantum Computing Academic League Movement (Volunteer)',
    period: pt ? 'jun. 2024 – mar. 2026' : 'Jun 2024 – Mar 2026', duration: pt ? '1 ano e 10 meses' : '1 year 10 months',
    affiliation: pt ? 'Voluntariado · Remoto' : 'Volunteer · Remote',
  })
  return [pronext, ita, foton, ...others]
}
export function experiencePath(id: string) {
  return '/experience/' + (id === 'foton-cto' ? 'foton' : id)
}
