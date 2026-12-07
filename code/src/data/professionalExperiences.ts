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


// Compact home editorial data; long-form research descriptions remain intact.
const compactSkills: Record<string, {en: string[]; pt: string[]}> = {
  "pronext": {
    "en": [
      "AI",
      "Software Dev",
      "Power Apps",
      "Automation",
      "Data Engineering"
    ],
    "pt": [
      "IA",
      "Dev. Software",
      "Power Apps",
      "Automação",
      "Eng. de Dados"
    ]
  },
  "ita": {
    "en": [
      "Sensor Fusion",
      "Applied Math",
      "AI",
      "Digital Twins",
      "3D Modeling"
    ],
    "pt": [
      "Fusão Sensorial",
      "Matemática",
      "IA",
      "Gêmeos Digitais",
      "Modelagem 3D"
    ]
  },
  "foton-cto": {
    "en": [
      "Tech Leadership",
      "Project Mgmt",
      "Software Dev",
      "Quantum Tech",
      "AI"
    ],
    "pt": [
      "Liderança Tech",
      "Gestão",
      "Dev. Software",
      "Tecn. Quânticas",
      "IA"
    ]
  },
  "quantum-leagues": {
    "en": [
      "Tech Leadership",
      "Quantum Computing",
      "Team Leadership",
      "Networking",
      "Science Outreach"
    ],
    "pt": [
      "Liderança Tech",
      "Comp. Quântica",
      "Liderança",
      "Articulação",
      "Divulgação"
    ]
  },
  "ufrgs": {
    "en": [
      "Data Science",
      "Python",
      "Statistics",
      "Graph Theory",
      "Econophysics"
    ],
    "pt": [
      "Ciência de Dados",
      "Python",
      "Estatística",
      "Grafos",
      "Econofísica"
    ]
  },
  "ufsm": {
    "en": [
      "Applied Math",
      "Modeling",
      "Optimization",
      "Scientific Computing",
      "Fortran / Shell"
    ],
    "pt": [
      "Matemática",
      "Modelagem",
      "Otimização",
      "Comp. Científica",
      "Fortran / Shell"
    ]
  }
}
const compactEditorial: Record<string, {en: string[]; pt: string[]}> = {
  "pronext": {
    "en": [
      "Mar 26 – Dec 26",
      "Software Development & Enterprise Automation",
      "Developed enterprise applications, automated workflows and Copilot AI agents using Microsoft Power Platform. Work included system integration, data engineering and governance for Brazilian and international clients."
    ],
    "pt": [
      "Mar 26 – Dez 26",
      "Desenvolvimento de Software e Automação",
      "Desenvolvimento de aplicações empresariais, fluxos automatizados e agentes Copilot no Microsoft Power Platform, incluindo integração de sistemas, engenharia de dados e governança para clientes brasileiros e internacionais."
    ]
  },
  "ita": {
    "en": [
      "Mar 26 – Present",
      "PhD Researcher — Electronic Engineering & Computing",
      "Doctoral research on classical–quantum sensor fusion for autonomous navigation without GNSS. Applied mathematics, state estimation and AI support computational modeling and system validation. Developing the NV Quantum Virtual Lab with 3D digital twins, chip and subsystem integration, a traceable technical inventory, international research connections and scientific literature reviews."
    ],
    "pt": [
      "Mar 26 – Atual",
      "Doutorado — Engenharia Eletrônica e Computação",
      "Pesquisa de doutorado em fusão sensorial clássico-quântica para navegação autônoma sem GNSS. Matemática aplicada, estimação de estado e IA apoiam a modelagem computacional e a validação de sistemas. Desenvolvimento do NV Quantum Virtual Lab com gêmeos digitais 3D, integração do chip e subsistemas, inventário rastreável, conexões internacionais e revisões bibliográficas."
    ]
  },
  "foton-cto": {
    "en": [
      "Jan 25 – Dec 26",
      "Tech Lead / President / AI Engineer",
      "Technology leadership and software engineering for the quantum ecosystem. Designed and deployed the institutional website, developed research management and scientific data platforms, and supported national partnerships and the Quantum Manifesto."
    ],
    "pt": [
      "Jan 25 – Dez 26",
      "Tech Lead / Presidente / Engenheiro de IA",
      "Liderança tecnológica e engenharia de software para o ecossistema quântico. Desenvolvimento e publicação do site institucional, plataformas de gestão de pesquisa e dados científicos, articulação nacional e Manifesto Quântico."
    ]
  },
  "quantum-leagues": {
    "en": [
      "Jun 24 – Mar 26",
      "Tech Lead / VP / Instructor & Speaker",
      "Co-founded and led technology for the national quantum computing league movement, contributing to the creation and support of more than ten academic leagues. Founded the UFRGS, PUCRS and Manaus leagues, organized the first UFRGS quantum computing week, supported other universities and built inter-league connections through academic events and science communication."
    ],
    "pt": [
      "Jun 24 – Mar 26",
      "Tech Lead / VP / Instrutor e Palestrante",
      "Cofundação e liderança tecnológica do movimento nacional de computação quântica, contribuindo para a criação e apoio a mais de dez ligas. Fundação das ligas UFRGS, PUCRS e Manaus, organização da primeira semana de computação quântica da UFRGS, apoio a outras universidades e articulação entre ligas por eventos e divulgação científica."
    ]
  },
  "ufrgs": {
    "en": [
      "Nov 22 – May 25",
      "MSc Researcher — Econophysics & Data Science",
      "MSc research in econophysics and complex systems, combining Python data pipelines, graph clustering and statistical modeling of socioeconomic indicators. Results include a peer-reviewed EPJ B publication, supplementary code and interactive research platforms."
    ],
    "pt": [
      "Nov 22 – Mai 25",
      "Mestrado — Econofísica e Ciência de Dados",
      "Pesquisa de mestrado em econofísica e sistemas complexos, combinando pipelines Python, agrupamento em grafos e modelagem estatística de indicadores socioeconômicos. Resultados incluem artigo no EPJ B, código suplementar e plataformas interativas de pesquisa."
    ]
  },
  "ufsm": {
    "en": [
      "Mar 20 – Aug 22",
      "BSc Physics — Computational Physics",
      "Undergraduate research at LABTMC focused on applied mathematics, graph systems, combinatorial optimization and computational physics. Developed numerical simulations of complex physical systems, investigated partial differential equations and optimized scientific code in Fortran and Shell. The work led to a peer-reviewed publication in Physica A (2023) on a bilayer honeycomb Ising model."
    ],
    "pt": [
      "Mar 20 – Ago 22",
      "Bacharelado — Física Computacional",
      "Pesquisa de graduação no LABTMC com foco em matemática aplicada, sistemas de grafos, otimização combinatória e física computacional. Desenvolvimento de simulações numéricas de sistemas físicos complexos, métodos para equações diferenciais parciais e otimização de código científico em Fortran e Shell. O trabalho resultou em artigo na Physica A (2023) sobre o modelo de Ising em bicamada honeycomb."
    ]
  }
}
export function experienceCompact(item: ProfessionalExperience, locale: Locale) {
  const lang = locale === 'pt-BR' ? 'pt' : 'en'
  const values = compactEditorial[item.id]?.[lang]
  return {period: values?.[0] ?? item.period, title: values?.[1] ?? item.title, summary: values?.[2] ?? item.summary ?? item.description}
}

export function professionalExperiences(rows: Experience[] | undefined, locale: Locale): ProfessionalExperience[] {
  const pt = locale === 'pt-BR'
  const existing = Array.isArray(rows) ? rows : []
  const defaults = (id: string, order: number): Experience => existing.find(row => row.id === id) ?? { id, order, title: '', organization: '', period: '', description: '' }
  const neutral = (row: Experience): ProfessionalExperience => ({
    ...row, institution: row.id === 'ufrgs' ? 'UFRGS' : row.id === 'ufsm' ? 'UFSM' : row.organization, tone: 'neutral', skills: [], related: experienceMedia(row.id,locale),
    ...(row.id === 'ufrgs' ? { logo: asset + 'ufrgs.svg', organizationUrl: 'https://www.ufrgs.br/' } : row.id === 'ufsm' ? { organizationUrl: 'https://www.ufsm.br/', logo: 'https://www.ufsm.br/app/uploads/2019/12/Bras%C3%A3o-vertical.png',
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
    description: (pt ? ["Pesquisa de doutorado em navegação autônoma sem GNSS, integrando sensoriamento clássico e quântico, fusão sensorial, estimação de estado e métodos computacionais inteligentes para sistemas críticos.","Aplicação de modelagem matemática, álgebra linear, probabilidade, estatística, métodos numéricos e otimização para representar sensores, incertezas e estados de navegação. Investigação de abordagens computacionais assistidas por IA para integração sensorial e validação de sistemas.","Desenvolvimento do NV Quantum Virtual Lab como ambiente de pesquisa orientado a gêmeos digitais da montagem Uncut Gem V1. Trabalho com softwares 3D, integração do chip e subsistemas, relações entre componentes, visualização da montagem e inventário técnico rastreável.","Construção de conexões internacionais de pesquisa vinculadas à tese e ao sensoriamento quântico. Desenvolvimento de revisões bibliográficas de alto nível, com aquisição estruturada de dados científicos e síntese crítica; a publicação é um objetivo de pesquisa, não um resultado já concluído.","Todas as disciplinas de doutorado concluídas; dedicação atual somente à pesquisa, conforme o compromisso de finais de semana anteriormente informado. O projeto acadêmico CE-235 de sistemas embarcados de tempo real documenta o trabalho com ANSYS SCADE."] : ["Doctoral research on GNSS-denied autonomous navigation, integrating classical and quantum sensing, sensor fusion, state estimation and intelligent computational methods for safety-critical systems.","Apply mathematical modeling, linear algebra, probability, statistics, numerical methods and optimization to model sensor behavior, uncertainty and navigation states. Investigate AI-assisted computational approaches to sensor integration and system validation.","Develop an NV Quantum Virtual Lab as a digital-twin-oriented research environment for the Uncut Gem V1 assembly. Work with 3D software, chip and subsystem integration, component relationships, assembly visualization and a traceable technical inventory.","Establish international research connections related to the doctoral thesis and quantum sensing. Develop high-quality literature reviews through structured scientific data acquisition and critical synthesis; publication is a research objective, not a completed result.","Completed all doctoral coursework; current activity is research only, with the previously stated weekend commitment. The CE-235 real-time embedded systems project documents academic work with ANSYS SCADE."]).join('\n\n'),
    summary: pt ? 'Pesquisa em navegação autônoma sem GNSS, fusão de sensores clássicos e quânticos, matemática aplicada, IA e gêmeos digitais. Desenvolvimento do NV Quantum Virtual Lab, modelagem 3D, integração de componentes e inventário técnico; articulação internacional e revisões bibliográficas.' : 'Research in GNSS-denied autonomous navigation, classical–quantum sensor fusion, applied mathematics, AI and digital twins. Developing the NV Quantum Virtual Lab, 3D modeling, component integration and technical inventory, alongside international research connections and literature reviews.',
    tone: 'neutral', organizationUrl: 'https://www.ita.br/', logo: asset + 'ita.svg', skills: pt ? ["Fusão Sensorial","Matemática Aplicada","Estimação de Estado","Navegação Autônoma","Sensoriamento Quântico","Inteligência Artificial","Gêmeos Digitais","Modelagem 3D","Integração de Sistemas","Inventário Técnico","Computação Científica","Revisões Bibliográficas"] : ["Sensor Fusion","Applied Mathematics","State Estimation","Autonomous Navigation","Quantum Sensing","Artificial Intelligence","Digital Twins","3D Modeling","Systems Integration","Technical Inventory","Scientific Computing","Literature Reviews"], related: experienceMedia('ita',locale),
  }
  const foton: ProfessionalExperience = {
    ...defaults('foton', 3), id: 'foton-cto', order: 3, institution: 'Instituto Foton', organization: 'Instituto Foton',
    organizationUrl: 'https://ictqfoton.org/',
    title: pt ? 'Tech Lead / Presidente / Engenheiro de IA' : 'Tech Lead / President / AI Engineer',
    period: pt ? 'jan. 2025 – dez. 2026' : 'Jan 2025 – Dec 2026',
    affiliation: pt ? 'VOLUNTÁRIO' : 'VOLUNTEER', ongoing: true,
    commitment: pt ? 'Voluntário · 2 finais de semana/mês' : 'Volunteer · 2 weekends/month',
    description: pt ? "Cofundador do Instituto Foton, com atuação em liderança tecnológica, engenharia de IA, engenharia de software, P&D e estratégia institucional em uma organização sem fins lucrativos dedicada a tecnologias quânticas e emergentes.\n\nEngenharia de Software e Desenvolvimento Tecnológico\n\n• Site do Instituto Foton — Concepção, desenvolvimento e publicação do site institucional, integrando laboratórios, iniciativas de inovação, parcerias, notícias e conteúdo multilíngue.\n\n• Foton Hub — Arquitetura e desenvolvimento de plataforma de gestão institucional integrando governança, gestão documental, automação e gestão de dados com React, TypeScript, SPFx e Microsoft 365. (Plataforma privada.)\n\n• ResearchFlow Foton — Desenvolvimento em andamento de plataforma segura de gestão de pesquisa, integrando laboratórios, relatórios, gravações de áudio, controle de acesso baseado em papéis e dashboards com React, TypeScript, Supabase e PostgreSQL.\n\n• LCR Research Hub — Desenvolvimento em andamento de plataforma de aquisição de dados científicos, integrando APIs acadêmicas, recuperação automatizada, extração de metadados e exportação bibliográfica.\n\nLiderança, Pesquisa e Inovação\n\n• Liderança de iniciativas multidisciplinares em IA aplicada, computação quântica, engenharia de software e tecnologias emergentes.\n\n• Estabelecimento de fluxos de desenvolvimento envolvendo requisitos, arquitetura, implementação, testes, segurança e publicação.\n\n• Participação em mais de 400 reuniões estratégicas com executivos, representantes governamentais, universidades e ecossistemas de inovação nas cinco macrorregiões do Brasil.\n\n• Fomento de parcerias institucionais, pesquisa aplicada, transferência tecnológica e inovação.\n\nTecnologias: Python · React · TypeScript · SPFx · Microsoft 365 · Supabase · PostgreSQL · REST APIs · IA Aplicada · Engenharia de Dados · Arquitetura de Software · Computação Quântica\n\nMandato presidencial em encerramento em 2026, com continuidade da atuação tecnológica voluntária." : "Co-founded Instituto Foton and lead technology development, AI engineering, software engineering, R&D, and institutional strategy at the nonprofit dedicated to quantum and emerging technologies.\n\nSoftware Engineering & Technology Development\n\n• Instituto Foton Website — Designed, developed, and deployed the institutional website, integrating research laboratories, innovation initiatives, partnerships, news, and multilingual content.\n\n• Foton Hub — Architected and developed an institutional management platform integrating governance, document management, automation, and data management using React, TypeScript, SPFx, and Microsoft 365. (Private Platform.)\n\n• ResearchFlow Foton — Currently developing a secure research management platform integrating laboratory management, researcher reports, audio recordings, role-based access control, and dashboards using React, TypeScript, Supabase, and PostgreSQL.\n\n• LCR Research Hub — Currently developing a scientific data acquisition platform integrating academic database APIs, automated data retrieval, metadata extraction, and bibliographic data export.\n\nLeadership, Research & Innovation\n\n• Lead multidisciplinary initiatives involving applied AI, quantum computing, software engineering, and emerging technologies.\n\n• Establish development workflows covering requirements, architecture, implementation, testing, security, and deployment.\n\n• Engaged in 400+ strategic meetings with executives, government representatives, universities, and innovation ecosystems across Brazil's five macro-regions.\n\n• Foster institutional partnerships, applied research, technology transfer, and innovation.\n\nTechnologies: Python · React · TypeScript · SPFx · Microsoft 365 · Supabase · PostgreSQL · REST APIs · Applied AI · Data Engineering · Software Architecture · Quantum Computing\n\nThe presidential term is concluding in 2026, with continuing volunteer technology work.",
    summary: pt ? 'Liderança em desenvolvimento tecnológico, engenharia de software, P&D e estratégia institucional. Mandato presidencial em encerramento em 2026, com continuidade da atuação tecnológica voluntária.' : 'Lead technology development, software engineering, R&D, and institutional strategy at Instituto Foton. The presidential term is concluding in 2026, with continuing volunteer technology work.',
    tone: 'foton', logo: asset + 'instituto-foton.svg',
    skills: pt ? ['Liderança em tecnologia','Gestão de projetos','Desenvolvimento de software','Tecnologias Quânticas','Inteligência artificial'] : ['Technology Leadership','Project Management','Software Development','Quantum Technologies','Artificial Intelligence'],
    related: experienceMedia('foton-cto',locale),
  }
  // LinkedIn screenshot identifies the national movement as LACQ Feynman.
  const others = existing.filter(row => !['pronext','ita','foton','foton-cto','lacq-feynman'].includes(row.id)).map(neutral).sort((a,b) => a.order-b.order)
  const lacq = others.find(row => row.id === 'quantum-leagues')
  if (lacq) Object.assign(lacq, {
    institution: 'LACQ Feynman', organization: 'LACQ Feynman', organizationUrl: 'https://lacqfeynman.com.br/', logo: asset + 'lacq-feynman.svg',
    description: (pt ? ["Cofundação do movimento brasileiro de ligas acadêmicas de computação quântica como vice-presidente voluntário, contribuindo para a criação e apoio a mais de dez ligas acadêmicas pelo Brasil.","Fundação pessoal da liga da UFRGS e organização da primeira semana acadêmica de computação quântica da UFRGS; fundação pessoal da liga da PUCRS, em Porto Alegre, e da liga de Manaus, na UEA.","Apoio à criação das ligas da USP, UNIFESP e UFCSPA (Universidade Federal de Ciências da Saúde de Porto Alegre), conectando computação quântica e ciências da saúde.","Intermediação e construção de pontes de colaboração com ligas existentes, incluindo a LACIQ da UFPE, no Nordeste, e a liga da UFPel, no Rio Grande do Sul. Distinção entre fundação, apoio direto e articulação entre ligas.","Criação da presença da liga no Instagram e apoio à divulgação científica pelo canal do YouTube da liga, eventos acadêmicos, mentorias e rodas de conversa entre estudantes e pesquisadores."] : ["Co-founded the Brazilian movement of academic quantum computing leagues as volunteer vice-president, contributing to the creation and support of more than ten academic leagues across Brazil.","Personally founded the UFRGS league and organized its first academic quantum computing week; personally founded the PUCRS league in Porto Alegre and the Manaus league at UEA.","Supported the creation of leagues at USP, UNIFESP and UFCSPA (Federal University of Health Sciences of Porto Alegre), connecting quantum computing with the health sciences.","Helped build collaboration bridges with existing academic leagues, including LACIQ at UFPE in the Northeast and the UFPel league in Rio Grande do Sul. Distinguished founding and direct support from inter-league coordination.","Created the league's Instagram presence and supported scientific communication through the league's YouTube channel, academic events, mentoring and discussions connecting students and researchers."]).join('\n\n'),
    summary: pt ? 'Cofundador do movimento nacional, com participação na criação e apoio a mais de dez ligas acadêmicas. Fundação pessoal das ligas UFRGS, PUCRS e UEA (Manaus), organização da primeira Semana LACQ-UFRGS e articulação de uma rede de colaboração científica.' : 'Co-founder of the national movement, contributing to the creation and support of more than ten academic leagues. Personally founded UFRGS, PUCRS and UEA (Manaus) leagues, organized the first UFRGS quantum computing week and built a collaborative scientific network.',
    title: pt ? 'Tech Lead / VP / Instrutor e Palestrante' : 'Tech Lead / VP / Instructor & Speaker',
    period: pt ? 'jun. 2024 – mar. 2026' : 'Jun 2024 – Mar 2026', duration: pt ? '1 ano e 10 meses' : '1 year 10 months',
    affiliation: pt ? 'Voluntariado' : 'Volunteer',
  })
  return [pronext, ita, foton, ...others].map(item => ({ ...item, skills: compactSkills[item.id]?.[pt ? 'pt' : 'en'] ?? item.skills.slice(0,5) }))
}
export function experiencePath(id: string) {
  return '/experience/' + (id === 'foton-cto' ? 'foton' : id)
}
