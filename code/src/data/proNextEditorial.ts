import type { Locale } from '../i18n/types'

export const proNextEditorial: Record<Locale, { title: string; organization: string; description: string; skills: string[] }> = {
  'en-US': {
    title: 'Software Development, Enterprise Automation & Applied AI',
    organization: 'ProNext · Internship Contract | Remote',
    description: 'Development of software solutions and end-to-end enterprise automation for Brazilian and international companies, with extensive use of Microsoft Power Automate. My work focuses on building Power Apps, designing and integrating complete automation pipelines and flows, handling and transforming data, and structuring Dataverse solutions into a usable client-facing experience. I also joined client meetings with international teams. Separately, I built one Copilot agent integrated with Power Automate; this was a specific project, not the primary scope of my role.',
    skills: ['Microsoft Power Automate', 'Power Apps', 'End-to-End Automation Pipelines', 'Dataverse', 'Enterprise Automation', 'Software Development', 'Data Handling & Analysis', 'Systems Integration', 'Microsoft Power Platform', 'SharePoint', 'Client-Facing Collaboration', 'One Copilot Agent with Power Automate'],
  },
  'pt-BR': {
    title: 'Desenvolvimento de Software, Automação Empresarial e IA Aplicada',
    organization: 'ProNext · Contrato de Estágio | Remoto',
    description: 'Desenvolvimento de soluções de software e automações empresariais end-to-end para empresas nacionais e internacionais, com uso extensivo do Microsoft Power Automate. Minha atuação é focada na criação de Power Apps, concepção e integração de pipelines e fluxos completos de automação, tratamento e transformação de dados e estruturação de soluções no Dataverse em uma experiência utilizável pelo cliente. Também participei de reuniões com equipes e clientes internacionais. Em um projeto específico, desenvolvi um agente com Copilot integrado ao Power Automate; essa foi uma entrega pontual, não o foco principal da minha atuação.',
    skills: ['Microsoft Power Automate', 'Power Apps', 'Pipelines de Automação End-to-End', 'Dataverse', 'Automação Empresarial', 'Desenvolvimento de Software', 'Tratamento e Análise de Dados', 'Integração de Sistemas', 'Microsoft Power Platform', 'SharePoint', 'Colaboração com Clientes', 'Um agente Copilot com Power Automate'],
  },
}

export const fotonCtoEditorial: Record<Locale, { order: number; title: string; organization: string; period: string; description: string }> = {
  'en-US': {
    order: 3,
    title: 'Volunteer Chief Technology Officer (CTO)',
    organization: 'Instituto Foton',
    period: 'Volunteer role',
    description: 'Provides volunteer technology leadership for a nonprofit scientific organization, including technology strategy, systems architecture, software development and coordination of the institutional technology ecosystem. This role is presented separately from the historical President & Co-Founder role.',
  },
  'pt-BR': {
    order: 3,
    title: 'Diretor de Tecnologia (CTO voluntário)',
    organization: 'Instituto Foton',
    period: 'Atuação voluntária',
    description: 'Atuação voluntária de liderança tecnológica em uma organização científica sem fins lucrativos, incluindo estratégia tecnológica, arquitetura de sistemas, desenvolvimento de software e coordenação do ecossistema tecnológico institucional. Este cargo é apresentado separadamente do histórico de Presidente e Cofundador.',
  },
}
