import type { Locale } from '../i18n/types'
import type { ProfessionalExperience } from './professionalExperiences'

type Context = { title: string; description: string; emphasis?: string }
type Editorial = { heading: string; suffix: string; subtitle: string; bullets: string[]; context: Context[] }
type Translation = Record<Locale, Editorial>
const content: Record<string, Translation> = {
  pronext: {
    'en-US': { heading:'Software Development', suffix:' & Enterprise Automation', subtitle:'Microsoft Power Platform · Automation · AI · Governance', bullets:[
      'End-to-end enterprise applications in Microsoft Power Platform.',
      'Power Apps, Power Fx, Power Automate, SharePoint and Dataverse.',
      'Automation pipelines, integrations, CRUD and data engineering.',
      'AI agent with Microsoft Copilot for document interpretation and information extraction.',
      'Governance, DEV/PROD environments, Entra ID, RBAC and ALM.',
      'Technical standards, maintainability, security and governance documentation.',
    ], context:[{title:'Copilot & Document Interpretation',description:'Project for an international company headquartered in ',emphasis:'Switzerland.'},{title:'Power Platform Best Practices',description:'Project for a multinational consulting and auditing company originally headquartered in ',emphasis:'Brazil.'}] },
    'pt-BR': { heading:'Desenvolvimento de Software', suffix:' e Automação Empresarial', subtitle:'Microsoft Power Platform · Automação · IA · Governança', bullets:[
      'Aplicações empresariais end-to-end no Microsoft Power Platform.',
      'Power Apps, Power Fx, Power Automate, SharePoint e Dataverse.',
      'Pipelines de automação, integrações, CRUD e engenharia de dados.',
      'Agente de IA com Microsoft Copilot para interpretação de documentos e extração de informações.',
      'Governança, ambientes DEV/PROD, Entra ID, RBAC e ALM.',
      'Padrões técnicos, manutenção, segurança e documentação de governança.',
    ], context:[{title:'Copilot e interpretação de documentos',description:'Projeto para uma empresa internacional sediada na ',emphasis:'Suíça.'},{title:'Boas práticas Power Platform',description:'Projeto para uma multinacional de consultoria e auditoria originalmente sediada no ',emphasis:'Brasil.'}] },
  },
  ita: {
  "en-US": {
    "heading": "PhD Researcher",
    "suffix": " — Electronic Engineering & Computing",
    "subtitle": "Sensor Fusion · Applied Mathematics · AI · Digital Twins",
    "bullets": [
      "Autonomous navigation without GNSS: classical–quantum sensing, sensor fusion and state estimation.",
      "Applied mathematics, uncertainty modeling, numerical methods and optimization.",
      "AI-assisted computational methods and validation of safety-critical systems.",
      "NV Quantum Virtual Lab: digital-twin-oriented 3D modeling, chip and subsystem integration.",
      "Traceable inventory, component relationships and assembly documentation.",
      "International research connections and high-level literature reviews in preparation."
    ],
    "context": [
      {
        "title": "NV Quantum Virtual Lab",
        "description": "3D research environment and digital-twin development for the Uncut Gem V1 assembly."
      },
      {
        "title": "Academic commitment",
        "description": "All coursework completed; research only, ",
        "emphasis": "2 weekends/month."
      }
    ]
  },
  "pt-BR": {
    "heading": "Pesquisador de Doutorado",
    "suffix": " — Engenharia Eletrônica e Computação",
    "subtitle": "Fusão Sensorial · Matemática Aplicada · IA · Gêmeos Digitais",
    "bullets": [
      "Navegação autônoma sem GNSS: sensoriamento clássico-quântico, fusão sensorial e estimação de estado.",
      "Matemática aplicada, modelagem de incertezas, métodos numéricos e otimização.",
      "Métodos computacionais assistidos por IA e validação de sistemas críticos.",
      "NV Quantum Virtual Lab: modelagem 3D orientada a gêmeos digitais, integração do chip e subsistemas.",
      "Inventário rastreável, relações entre componentes e documentação da montagem.",
      "Conexões internacionais de pesquisa e revisões bibliográficas de alto nível em preparação."
    ],
    "context": [
      {
        "title": "NV Quantum Virtual Lab",
        "description": "Ambiente de pesquisa 3D e desenvolvimento de gêmeo digital para a montagem Uncut Gem V1."
      },
      {
        "title": "Dedicação acadêmica",
        "description": "Todas as disciplinas concluídas; somente pesquisa, ",
        "emphasis": "2 finais de semana/mês."
      }
    ]
  }
},
  'foton-cto': {
    'en-US': {heading:'Technology Leadership',suffix:' / President & Co-Founder',subtitle:'Software Engineering · R&D · Quantum Technologies · Innovation',bullets:['Technology leadership and institutional strategy for a nonprofit quantum technology organization.','Designed and deployed the multilingual Instituto Foton website.','Architected Foton Hub, a private institutional management platform.','Developing ResearchFlow Foton and LCR Research Hub for research management and scientific data acquisition.','Established requirements, architecture, implementation, testing, security and deployment workflows.','Fostered institutional partnerships, applied research and technology transfer.'],context:[{title:'National engagement',description:'400+ strategic meetings with government, industry, universities and innovation ecosystems across ',emphasis:'Brazil’s five macro-regions.'},{title:'Volunteer leadership',description:'Presidential term concluding in 2026; continuing volunteer technology work, ',emphasis:'2 weekends/month.'}]},
    'pt-BR': {heading:'Liderança em Tecnologia',suffix:' / Presidente e Cofundador',subtitle:'Engenharia de Software · P&D · Tecnologias Quânticas · Inovação',bullets:['Liderança tecnológica e estratégia institucional de organização sem fins lucrativos.','Concepção, desenvolvimento e publicação do site multilíngue do Instituto Foton.','Arquitetura do Foton Hub, plataforma privada de gestão institucional.','Desenvolvimento do ResearchFlow Foton e LCR Research Hub para gestão de pesquisa e aquisição de dados científicos.','Fluxos de requisitos, arquitetura, implementação, testes, segurança e publicação.','Parcerias institucionais, pesquisa aplicada e transferência tecnológica.'],context:[{title:'Articulação nacional',description:'Mais de 400 reuniões estratégicas com governo, indústria, universidades e ecossistemas de inovação nas ',emphasis:'cinco macrorregiões do Brasil.'},{title:'Liderança voluntária',description:'Mandato presidencial em encerramento em 2026; continuidade da atuação tecnológica voluntária, ',emphasis:'2 finais de semana/mês.'}]},
  },
  ufrgs: {
    'en-US': {heading:'Econophysics & Data Science',suffix:' — MSc Researcher',subtitle:'Python · Jupyter · Statistical Physics · Complex Systems',bullets:['End-to-end Python/Jupyter pipelines for heterogeneous socioeconomic datasets.','ETL, cleaning, standardization, integration and data validation/QA.','Graph-based clustering, statistical inference, scikit-learn and reproducible workflows.','Comparative visual analytics of Brazil, the United States and Latin America.'],context:[{title:'Research output',description:'Peer-reviewed econophysics research in ',emphasis:'European Physical Journal B (2024).'}, {title:'Scientific computing',description:'MetCompB and Cities Comparison connect numerical methods, data analysis and visualization.'}]},
    'pt-BR': {heading:'Econofísica e Ciência de Dados',suffix:' — Pesquisador de Mestrado',subtitle:'Python · Jupyter · Física Estatística · Sistemas Complexos',bullets:['Pipelines end-to-end em Python/Jupyter para bases socioeconômicas heterogêneas.','ETL, limpeza, padronização, integração e validação/QA dos dados.','Clustering em grafos, inferência estatística, scikit-learn e fluxos reprodutíveis.','Visualização comparativa de Brasil, Estados Unidos e América Latina.'],context:[{title:'Produção científica',description:'Pesquisa de econofísica publicada em ',emphasis:'European Physical Journal B (2024).'}, {title:'Computação científica',description:'MetCompB e Cities Comparison conectam métodos numéricos, análise de dados e visualização.'}]},
  },
  ufsm: {
    'en-US': {heading:'BSc in Physics',suffix:' — Computational Physics & Condensed Matter',subtitle:'Applied Mathematics · Numerical Methods · Fortran · Shell',bullets:['Mathematical modeling, combinatorial optimization and numerical approaches to partial differential equations.','Algorithm development, computational simulations and scientific programming.','Automated reproducible pre-processing, execution and post-processing pipelines.','Processed large simulation datasets with Jupyter, Linux, Fortran, C and Shell.','Optimized numerical routines by approximately 50%.'],context:[{title:'Scientific publication',description:'Ising bilayer honeycomb lattice study in ',emphasis:'Physica A (2023).'}, {title:'Numerical optimization',description:'Reproducible computational workflows and numerical performance.'}]},
    'pt-BR': {heading:'Bacharelado em Física',suffix:' — Física Computacional e Matéria Condensada',subtitle:'Matemática aplicada · Métodos numéricos · Fortran · Shell',bullets:['Modelagem matemática, otimização combinatória e abordagens numéricas para equações diferenciais parciais.','Desenvolvimento de algoritmos, simulações e programação científica.','Automação de pipelines reprodutíveis de pré-processamento, execução e pós-processamento.','Processamento de grandes conjuntos de dados de simulação com Jupyter, Linux, Fortran, C e Shell.','Otimização de rotinas numéricas em aproximadamente 50%.'],context:[{title:'Publicação científica',description:'Estudo de rede honeycomb de Ising em bicamada publicado em ',emphasis:'Physica A (2023).'}, {title:'Otimização numérica',description:'Fluxos computacionais reprodutíveis e desempenho numérico.'}]},
  },
  'quantum-leagues': {
  "en-US": {
    "heading": "Tech Lead / Co-Founder & Vice-President",
    "suffix": " — LACQ Feynman",
    "subtitle": "Quantum Computing · National Academic Networks · Volunteer Leadership",
    "bullets": [
      "Personally founded the UFRGS, PUCRS (Porto Alegre) and UEA (Manaus) leagues.",
      "Organized the first UFRGS academic quantum computing week.",
      "Helped establish leagues at USP, UNIFESP and UFCSPA (health sciences).",
      "Connected existing leagues, including LACIQ–UFPE and UFPel.",
      "Created the league's Instagram presence and supported science communication on YouTube."
    ],
    "context": [
      {
        "title": "National impact",
        "description": "Contributed to the creation and support of ",
        "emphasis": "more than 10 academic leagues."
      },
      {
        "title": "Volunteer leadership",
        "description": "Co-founder and vice-president, June 2024 – March 2026."
      }
    ]
  },
  "pt-BR": {
    "heading": "Tech Lead / Cofundador e Vice-presidente",
    "suffix": " — LACQ Feynman",
    "subtitle": "Computação Quântica · Redes Acadêmicas Nacionais · Liderança Voluntária",
    "bullets": [
      "Fundação pessoal das ligas UFRGS, PUCRS (Porto Alegre) e UEA (Manaus).",
      "Organização da primeira semana acadêmica de computação quântica da UFRGS.",
      "Apoio à criação das ligas USP, UNIFESP e UFCSPA (ciências da saúde).",
      "Articulação com ligas existentes, incluindo LACIQ–UFPE e UFPel.",
      "Criação da presença da liga no Instagram e apoio à divulgação científica no YouTube."
    ],
    "context": [
      {
        "title": "Impacto nacional",
        "description": "Participação na criação e apoio a ",
        "emphasis": "mais de 10 ligas acadêmicas."
      },
      {
        "title": "Liderança voluntária",
        "description": "Cofundador e vice-presidente, junho de 2024 – março de 2026."
      }
    ]
  }
},
}
export function experienceEditorial(item: ProfessionalExperience, locale: Locale): Editorial {
  return content[item.id]?.[locale] ?? {heading:item.title,suffix:'',subtitle:item.institution,bullets:item.description.split(/\n+/).filter(Boolean).slice(0,4),context:[]}
}
