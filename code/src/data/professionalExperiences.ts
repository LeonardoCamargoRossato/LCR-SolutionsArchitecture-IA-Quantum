import type { Experience } from '../domain/models/About'
import type { Locale } from '../i18n/types'
import { fotonEcosystemContent } from './fotonEcosystem'

type Related = { title: string; description: string; image?: string; private?: boolean }
export type ProfessionalExperience = Experience & {
  institution: string; affiliation?: string; duration?: string; ongoing?: boolean;
  commitment?: string; coursework?: string; logo?: string; tone: 'pronext' | 'foton' | 'neutral';
  skills: string[]; related: Related[]; summary?: string
}
const asset = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'assets/institutions/svg/'

// Author-supplied LinkedIn editorial document (December 2026).
// The first five documented competencies are not independently verified LinkedIn skill badges.
// The illustrations require publication approval: no files or client material are imported.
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
    { title: 'Intelligent Document Processing | AI Agent', description: 'Developed and improved an AI agent using Microsoft Copilot and Power Automate to interpret invoice and form images and extract structured information.' },
    { title: 'End-to-End Enterprise Application | Power Platform', description: 'Built business applications integrating Power Apps, Power Fx, Power Automate, Dataverse, and SharePoint, connecting user interfaces, business logic, workflows, and data management.' },
    { title: 'Enterprise Workflow Automation | Power Automate', description: 'Designed and implemented automation pipelines connecting business applications, approval workflows, data processing, and enterprise data sources using Power Automate, SharePoint, and Dataverse.' },
    { title: 'Power Platform Governance | Security & ALM', description: 'Designed and tested governance solutions for DEV and PROD environments, including access approvals, Microsoft Entra ID security groups, role-based access control, and application lifecycle management practices.' },
    { title: 'Power Platform Best Practices | Bilingual Learning App', description: 'Developed a bilingual interactive application using Power Apps and Power Fx, combining educational content, low-code development guidelines, and quizzes to support best practices.' },
  ],
  'pt-BR': [
    { title: 'Intelligent Document Processing | AI Agent', description: 'Desenvolvimento e aprimoramento de agente de IA com Microsoft Copilot e Power Automate para interpretar imagens de faturas e formulários e extrair informações estruturadas.' },
    { title: 'End-to-End Enterprise Application | Power Platform', description: 'Aplicações empresariais integrando Power Apps, Power Fx, Power Automate, Dataverse e SharePoint, conectando interfaces, lógica, fluxos e gestão de dados.' },
    { title: 'Enterprise Workflow Automation | Power Automate', description: 'Pipelines de automação conectando aplicações, aprovações, processamento e fontes corporativas de dados com Power Automate, SharePoint e Dataverse.' },
    { title: 'Power Platform Governance | Security & ALM', description: 'Governança DEV/PROD, aprovações de acesso, grupos Microsoft Entra ID, controle de acesso baseado em papéis e práticas de ALM.' },
    { title: 'Power Platform Best Practices | Bilingual Learning App', description: 'Aplicação interativa bilíngue com Power Apps e Power Fx, conteúdo educacional, boas práticas low-code e quizzes.' },
  ],
}

export function professionalExperiences(rows: Experience[] | undefined, locale: Locale): ProfessionalExperience[] {
  const pt = locale === 'pt-BR'
  const existing = Array.isArray(rows) ? rows : []
  const defaults = (id: string, order: number): Experience => existing.find(row => row.id === id) ?? { id, order, title: '', organization: '', period: '', description: '' }
  const neutral = (row: Experience): ProfessionalExperience => ({
    ...row, institution: row.organization, tone: 'neutral', skills: [], related: [],
    affiliation: ['ufsm','ufrgs'].includes(row.id) ? (pt ? 'Pesquisa acadêmica' : 'Academic research') : row.id === 'quantum-leagues' ? (pt ? 'Voluntariado' : 'Volunteer') : undefined,
  })
  const pronext: ProfessionalExperience = {
    ...defaults('pronext', 1), id: 'pronext', order: 1, institution: 'ProNext', organization: 'ProNext',
    title: pt ? 'Estagiário em Desenvolvimento de Software e Automação Empresarial' : 'Software Development & Enterprise Automation Intern',
    affiliation: pt ? 'Estágio · Remoto' : 'Internship · Remote',
    period: pt ? 'mar. 2026 – dez. 2026' : 'Mar 2026 – Dec 2026', duration: pt ? '10 meses' : '10 months',
    description: proNextDescription[locale].join('\n\n'),
    summary: proNextDescription[locale].slice(0, 3).join('\n\n') + '\n\n' + (pt ? 'Também desenvolvi um agente Copilot integrado ao Power Automate e participei de iniciativas corporativas com clientes nacionais e internacionais.' : 'Also developed a Copilot agent integrated with Power Automate and participated in enterprise initiatives with Brazilian and international clients.'),
    tone: 'pronext', skills: ['Power Apps', 'Power Fx', 'Power Automate', 'Dataverse', 'SharePoint'], related: proNextRelated[locale],
  }
  const ita: ProfessionalExperience = {
    ...defaults('ita', 2), id: 'ita', order: 2, institution: 'ITA', organization: pt ? 'Instituto Tecnológico de Aeronáutica (ITA)' : 'Aeronautics Institute of Technology (ITA)',
    title: pt ? 'Pesquisador de Doutorado — Engenharia Eletrônica e Computação' : 'PhD Researcher — Electronic Engineering & Computing',
    period: pt ? '2026 – atual' : '2026 – present', ongoing: true,
    affiliation: pt ? 'Pesquisa de doutorado' : 'Doctoral research',
    coursework: pt ? 'Todas as disciplinas concluídas' : 'All coursework completed',
    commitment: pt ? 'Somente pesquisa · 2 finais de semana/mês' : 'Research only · 2 weekends/month',
    description: defaults('ita', 2).description || (pt ? 'Pesquisa em navegação autônoma sem GNSS e integração de sensores clássicos e quânticos.' : 'Research in GNSS-denied autonomous navigation and integration of classical and quantum sensors.'),
    tone: 'neutral', logo: asset + 'ita.svg', skills: [], related: [],
  }
  const foton: ProfessionalExperience = {
    ...defaults('foton', 3), id: 'foton-cto', order: 3, institution: 'Instituto Foton', organization: 'Instituto Foton',
    organizationUrl: 'https://institutofoton.org/',
    title: pt ? 'Líder de Tecnologia / Presidente e Cofundador' : 'Tech Lead / President & Co-Founder',
    period: pt ? 'Presidência: 2024–2026' : 'Presidency: 2024–2026',
    affiliation: pt ? 'VOLUNTÁRIO' : 'VOLUNTEER', ongoing: true,
    commitment: pt ? 'Voluntário · 2 finais de semana/mês' : 'Volunteer · 2 weekends/month',
    description: (pt ? 'Liderança tecnológica voluntária de uma organização científica sem fins lucrativos, abrangendo estratégia tecnológica, arquitetura de sistemas, desenvolvimento de software, gestão e coordenação do ecossistema tecnológico institucional. Mandato presidencial em encerramento em 2026, com continuidade da atuação tecnológica voluntária.' : 'Volunteer technology leadership for a nonprofit scientific organization, covering technology strategy, systems architecture, software development, management and coordination of the institutional technology ecosystem. The presidential term is concluding in 2026, with continuing volunteer technology work.') + (defaults('foton', 3).description ? '\n\n' + defaults('foton', 3).description : ''),
    tone: 'foton', logo: asset + 'instituto-foton.svg', skills: [],
    related: fotonEcosystemContent[locale].components.map(item => ({title: item.name, description: item.problem, image: item.imagePaths[0], private: item.private})),
  }
  // Preserve the separate national movement and all other existing entries.
  // The author's May profile confirms LACQ co-founding but not exact dates.
  const others = existing.filter(row => !['pronext','ita','foton','foton-cto'].includes(row.id)).map(neutral).sort((a,b) => a.order-b.order)
  if (!others.some(row => /lacq|feynman/i.test(row.id + ' ' + row.organization))) {
    others.push({
      id: 'lacq-feynman', order: 999, institution: 'LACQ Feynman', organization: 'LACQ Feynman',
      title: pt ? 'Cofundador' : 'Co-Founder', period: pt ? 'Período a confirmar' : 'Dates to be confirmed',
      description: pt ? 'Atuação na formação de talentos e no desenvolvimento do movimento nacional de ligas acadêmicas de computação quântica.' : 'Focused on talent development and building the national movement of quantum computing academic leagues in Brazil.',
      tone: 'neutral', skills: [], related: [],
    })
  }
  return [pronext, ita, foton, ...others]
}
export function experiencePath(id: string) {
  return '/experience/' + (id === 'foton-cto' ? 'foton' : id)
}
