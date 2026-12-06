import type { Locale } from '../i18n/types'

export type Related = { title: string; description: string; image?: string; fullImage?: string; private?: boolean; illustrative?: boolean; publicUrl?: string }
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'assets/experience/'
function media(group: string, name: string, title: string, description: string, extra: Partial<Related> = {}): Related {
  return { title, description, image: base + group + '/' + name + '.webp', fullImage: base + group + '/' + name + '.png', ...extra }
}

export function experienceMedia(id: string, locale: Locale): Related[] {
  const pt = locale === 'pt-BR'
  if (id === 'ita') return [
    media('ita','ce235','CE-235 | Real-Time Embedded Systems',pt ? 'Documentação acadêmica da disciplina de Sistemas Embarcados de Tempo Real, incluindo laboratórios com ANSYS SCADE e participação no Projeto Acadêmico SPRB-TR/BD.' : 'Academic documentation of the Real-Time Embedded Systems course, including ANSYS SCADE laboratories and participation in the SPRB-TR/BD academic project.'),
    media('ita','nv-quantum-lab','NV Quantum Virtual Lab',pt ? 'Ambiente virtual de pesquisa para explorar a montagem Uncut Gem V1, seus subsistemas, componentes, inventário e fluxo de montagem. Projeto acadêmico independente.' : 'Virtual research environment for exploring the Uncut Gem V1 assembly, subsystems, components, inventory and assembly flow. Independent academic project.'),
  ]
  if (id === 'ufrgs') return [
    media('ufrgs','metcompb','MetCompB | Scientific Computing Lab',pt ? 'Portal de notebooks, exercícios, provas, simulações e videoaulas de Métodos Computacionais B, conectando métodos numéricos e computação científica com Python e Jupyter.' : 'Portal for notebooks, exercises, exams, simulations and video lessons from Computational Methods B, connecting numerical methods and scientific computing with Python and Jupyter.'),
    media('ufrgs','cities-comparison','Cities Comparison',pt ? 'Software derivado da pesquisa de mestrado: pipelines Python/Jupyter, ETL, clustering em grafos e visualização comparativa de indicadores socioeconômicos.' : 'Software derived from MSc research: Python/Jupyter pipelines, ETL, graph-based clustering and comparative visualization of socioeconomic indicators.'),
  ]
  if (id === 'foton-cto') return [
    media('foton','research-hub','LCR Research Hub | Scientific Data Engineering & API Integration',pt ? 'Plataforma de aquisição de dados científicos em desenvolvimento, integrando APIs de bases acadêmicas, recuperação automatizada de dados, extração de metadados e exportação bibliográfica.' : 'Currently developing a scientific data acquisition platform integrating academic database APIs, automated data retrieval, metadata extraction, and bibliographic data export.',{private:true,publicUrl:'https://leonardocamargorossato.github.io/LCR-ResearchHub/'}),
    media('foton','researchflow','ResearchFlow Foton | Research Management Platform',pt ? 'Plataforma segura de gestão de pesquisa em desenvolvimento, integrando laboratórios, relatórios de pesquisadores, gravações de áudio, controle de acesso baseado em papéis e dashboards com React, TypeScript, Supabase e PostgreSQL.' : 'Currently developing a secure research management platform integrating laboratory management, researcher reports, audio recordings, role-based access control, and dashboards using React, TypeScript, Supabase, and PostgreSQL.',{private:true,publicUrl:'https://leonardocamargorossato.github.io/ResearchFlow-Foton/'}),
    media('foton','foundation','Instituto Foton | Institutional Website & Foundation',pt ? 'Concepção, desenvolvimento e publicação do site institucional, integrando laboratórios, iniciativas de inovação, parcerias, notícias e conteúdo multilíngue. A fundação formal ocorreu em 30 de janeiro de 2025.' : 'Designed, developed, and deployed the institutional website, integrating research laboratories, innovation initiatives, partnerships, news, and multilingual content. The formal foundation took place on January 30, 2025.',{publicUrl:'https://institutofoton.org/'}),
    media('foton','quantum-manifesto','National Quantum Manifesto | Institutional Leadership & National Engagement',pt ? 'Participação no desenvolvimento do Manifesto Quântico Nacional, articulando ciência, cooperação e tecnologia com interlocutores de diferentes regiões brasileiras.' : 'Contributed to the development of Brazil’s National Quantum Manifesto, connecting science, cooperation and technology with stakeholders across Brazil’s regions.'),
  ]
  return []
}
export function proNextMedia(items: Related[]): Related[] {
  const names = ['intelligent-document-processing','enterprise-application','workflow-automation','governance-security','best-practices']
  return items.map((item,index) => media('pronext',names[index],item.title,item.description,{illustrative:true}))
}
