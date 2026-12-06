import type { Locale } from '../i18n/types'

/** Three editorial competencies per portfolio card; full technology stacks stay in each case study. */
export const projectCompetencies: Record<string, Record<Locale, string[]>> = {
  'foton-hub': {
    'en-US': ['Enterprise Architecture', 'Systems Integration', 'Automation'],
    'pt-BR': ['Arquitetura Corporativa', 'Integração de Sistemas', 'Automação'],
  },
  animefinder: {
    'en-US': ['Hybrid RAG', 'Vector Search', 'AI Agents'],
    'pt-BR': ['RAG Híbrido', 'Busca Vetorial', 'Agentes de IA'],
  },
  'cities-comparing': {
    'en-US': ['Data Engineering', 'Statistical Analysis', 'Clustering'],
    'pt-BR': ['Engenharia de Dados', 'Análise Estatística', 'Clustering'],
  },
  hamlet: {
    'en-US': ['RAG', 'Conversational AI', 'Knowledge Retrieval'],
    'pt-BR': ['RAG', 'IA Conversacional', 'Recuperação de Conhecimento'],
  },
  webseer: {
    'en-US': ['Text Mining', 'Graph Analysis', 'Visual Analytics'],
    'pt-BR': ['Mineração de Texto', 'Análise de Grafos', 'Análise Visual'],
  },
  'metcompb-landing-page': {
    'en-US': ['Computational Physics', 'Numerical Modeling', 'Scientific Computing'],
    'pt-BR': ['Física Computacional', 'Modelagem Numérica', 'Computação Científica'],
  },
  'speaker-portfolio': {
    'en-US': ['Science Communication', 'Leadership', 'Public Speaking'],
    'pt-BR': ['Comunicação Científica', 'Liderança', 'Oratória'],
  },
  'quantum-education-apps': {
    'en-US': ['Game Development', 'Educational Technology', 'Quantum Computing'],
    'pt-BR': ['Desenvolvimento de Jogos', 'Tecnologia Educacional', 'Computação Quântica'],
  },
  'operational-excellence': {
    'en-US': ['Operational Excellence', 'Scientific Research', 'Quantum Technologies'],
    'pt-BR': ['Excelência Operacional', 'Pesquisa Científica', 'Tecnologias Quânticas'],
  },
  'ce235-real-time-systems': {
    'en-US': ['Real-Time Systems', 'Embedded Systems', 'System Integration'],
    'pt-BR': ['Sistemas de Tempo Real', 'Sistemas Embarcados', 'Integração de Sistemas'],
  },
  'lcr-portfolio': {
    'en-US': ['Software Architecture', 'CI/CD', 'Quality Engineering'],
    'pt-BR': ['Arquitetura de Software', 'CI/CD', 'Engenharia da Qualidade'],
  },
  'lcr-researchhub': {
    'en-US': ['Data Acquisition', 'API Integration', 'Data Pipelines'],
    'pt-BR': ['Aquisição de Dados', 'Integração de APIs', 'Pipelines de Dados'],
  },
  'embedded-control-platform': {
    'en-US': ['IoT', 'Embedded Systems', 'Automation'],
    'pt-BR': ['IoT', 'Sistemas Embarcados', 'Automação'],
  },
}
