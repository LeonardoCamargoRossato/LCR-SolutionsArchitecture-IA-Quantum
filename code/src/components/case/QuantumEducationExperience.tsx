import type { Locale } from '../../i18n/types'
import './QuantumEducationExperience.css'

const gameUrl = 'https://leonardocamargorossato.github.io/QuantumBalls-BrickBreaker/'
const gameRepository = 'https://github.com/LeonardoCamargoRossato/QuantumBalls-BrickBreaker'
const teleportUrl = 'https://teleport-quantum-communication.streamlit.app'
const contactEmail = 'mailto:leo.c.rossato@gmail.com?subject=POC%20de%20jogos%20qu%C3%A2nticos%20educacionais'
const instituteContact = 'https://leonardocamargorossato.github.io/InstitutoFoton.org/contato#contato-intro'
const educationAsset = (name: string) => `${import.meta.env.BASE_URL}assets/projects/quantum-education-apps/${name}`

export function QuantumEducationExperience({ locale }: { locale: Locale }) {
  const pt = locale === 'pt-BR'
  const copy = pt ? {
    demoLabel: 'DEMONSTRAÇÃO PÚBLICA',
    demoTitle: 'Quantum Balls Brick Breaker',
    demoBody: 'Jogo arcade 2D construído com React, TypeScript e Canvas. O motor combina física clássica de colisões, progressão de dificuldade e mecânicas de entretenimento inspiradas em fenômenos quânticos.',
    demoFacts: ['70 fases e progressão de dificuldade', 'Controles por toque no celular e teclado ou mouse no computador', 'Web Audio para música e efeitos', 'Tunelamento: abstração de 5% por contato elegível com uma partícula ativa'],
    openGame: 'Abrir demonstração',
    source: 'Repositório público',
    note: 'As mecânicas são abstrações de game design inspiradas em física; o jogo não é uma simulação científica rigorosa.',
    privateLabel: 'OUTRAS INICIATIVAS · REPOSITÓRIOS PRIVADOS',
    privateTitle: 'Jogos em desenvolvimento',
    privateBody: 'Os projetos abaixo permanecem privados para proteger código, métodos educacionais e designs ainda não publicados.',
    privateStatus: 'Acesso privado',
    privateGames: [
      { name: 'Circuit Quantum Memory', detail: 'Jogo educacional de reconhecimento e reconstrução de circuitos, com Q-Blocks, portas quânticas e operações de controle e alvo. A campanha progride do mundo microscópico a qubits e circuitos.', status: 'Repositório privado' },
      { name: 'Circuit Logic', detail: 'Iniciativa para avançar da memorização visual ao raciocínio lógico e à construção de circuitos por desafios. A documentação consultada ainda o descreve como planejado.', status: 'Desenvolvimento privado' },
      { name: 'Quantum Tower Defense', detail: 'Iniciativa de estratégia e entretenimento com temática quântica. Os detalhes de design permanecem reservados.', status: 'Desenvolvimento privado' },
    ],
    methodLabel: 'ABORDAGEM EDUCACIONAL',
    methodTitle: 'From Blocks to Quantum Programming',
    methodTitlePt: 'Do Bloco à Programação Quântica',
    methodBody: 'Uma sequência visual para construir intuição antes de formalizar a matemática e escrever programas. A proposta de aprendizagem baseada em blocos foi concebida inicialmente pelo autor e depois refinada ao reconhecer convergências com CPA; a autoria do CPA e das teorias de Bruner não é atribuída ao autor.',
    steps: ['Manipular', 'Visualizar', 'Compreender', 'Formalizar', 'Programar'],
    progression: ['Q-Blocks', 'Circuitos quânticos', 'Álgebra linear e notação de Dirac', 'Qiskit'],
    hadamard: 'Uma mesma operação em quatro formas',
    hadamardStages: [
      { label: 'BLOCO', value: 'H · bloco manipulável' },
      { label: 'CIRCUITO', value: '|0⟩ ── H ──' },
      { label: 'MATEMÁTICA', value: 'H|0⟩ = (|0⟩ + |1⟩)/√2' },
      { label: 'QISKIT', value: 'qc.h(0)' },
    ],
    cpaLabel: 'FUNDAMENTAÇÃO PEDAGÓGICA',
    cpaTitle: 'Concrete · Pictorial · Abstract',
    cpaBody: 'CPA organiza a aprendizagem em três representações: manipulação concreta, interpretação pictórica e formalização abstrata. A proposta QuantumBlocks adapta essa progressão à computação quântica e acrescenta a transição para circuitos e programação. A ideia conversa com os modos enativo, icônico e simbólico discutidos por Jerome Bruner; não implica eficácia pedagógica validada.',
    cpaStages: [
      { label: 'CONCRETE', detail: 'Objetos e representações interativas manipuláveis.' },
      { label: 'PICTORIAL', detail: 'Diagramas e imagens que conectam ação e conceito.' },
      { label: 'ABSTRACT', detail: 'Símbolos, conceitos e equações.' },
    ],
    references: 'Referências',
    storytellingLabel: 'DESIGN DE JOGOS',
    storytellingTitle: 'Narrative-Driven Learning & Game Design',
    storytellingBody: 'No CircuitMemory, storyboard, campanha e capítulos organizam a introdução gradual de conceitos, desafios e dificuldade. A campanha começa pelo mundo microscópico, avança a qubits e portas, e chega a operações entre qubits e circuitos. A identidade visual e a terminologia científica acompanham as mecânicas, sem expor o storyboard integral.',
    storytellingTags: ['Storyboard e capítulos progressivos', 'Introdução gradual de conceitos', 'Desafios interativos e progressão de dificuldade', 'Narrativa integrada às mecânicas'],
    academicLabel: 'PROPOSTA DE PESQUISA · PPGIE/UFRGS',
    academicTitle: 'Educação em tecnologias quânticas',
    academicBody: 'Uma proposta acadêmica anterior, distinta do doutorado atual no ITA, discutiu a introdução de tecnologias e computação quântica na formação de jovens e professores. O plano prevê investigar formação docente, progressão de conteúdos, pensamento computacional, interdisciplinaridade e letramento científico e tecnológico, incluindo possível integração com a BNCC e metodologias ativas. As intervenções e a ementa completa permanecem reservadas; resultados de validação ainda não são apresentados como concluídos.',
    academicTags: ['Ensino básico e técnico', 'Formação de professores', 'Pensamento computacional', 'Interdisciplinaridade e letramento científico', 'Integração possível com a BNCC'],
    previousLabel: 'EXPERIÊNCIA ANTERIOR',
    previousTitle: 'Quantum Teleportation',
    previousBody: 'A experiência de teleporte quântico apresentada anteriormente no portfólio continua disponível e antecede a expansão para jogos e plataformas educacionais. Desenvolvida com Python, Streamlit e Jupyter Notebook, explora preparação de estados, o protocolo Alice–Bob, medição, comunicação clássica e verificação do estado final.',
    openTeleport: 'Abrir experiência de teleporte',
    privacy: 'Diversas aplicações deste ecossistema são mantidas em repositórios privados para preservar a propriedade intelectual, as metodologias educacionais, o código-fonte e os projetos de jogos ainda não publicados. Quantum Balls Brick Breaker está disponível como demonstração pública.',
    otherLabel: 'OUTRAS LINHAS',
    otherTitle: 'Computação e ciência para diferentes públicos',
    otherBody: 'O trabalho também explora criptografia pós-quântica, introdução à computação no ensino fundamental, lógica computacional no ensino médio, aprendizagem progressiva de circuitos e comunicação e alfabetização quântica. Os nomes e detalhes de iniciativas privadas não são divulgados.',
    skillsLabel: 'COMPETÊNCIAS APLICADAS',
    skillsTitle: 'Da ideia à experiência interativa',
  } : {
    demoLabel: 'PUBLIC DEMONSTRATION',
    demoTitle: 'Quantum Balls Brick Breaker',
    demoBody: 'A 2D arcade game built with React, TypeScript and Canvas. Its engine combines classical collision physics, progressive difficulty and entertainment mechanics inspired by quantum phenomena.',
    demoFacts: ['70 stages with progressive difficulty', 'Touch controls on mobile; keyboard or mouse on desktop', 'Web Audio music and sound effects', 'Tunnelling: a 5% abstraction per eligible contact with one active particle'],
    openGame: 'Open public demo',
    source: 'Public repository',
    note: 'The mechanics are game-design abstractions inspired by physics; this is not a rigorous scientific simulation.',
    privateLabel: 'OTHER INITIATIVES · PRIVATE REPOSITORIES',
    privateTitle: 'Games in development',
    privateBody: 'The projects below remain private to protect source code, educational methods and unpublished designs.',
    privateStatus: 'Private access',
    privateGames: [
      { name: 'Circuit Quantum Memory', detail: 'An educational game for recognizing and reconstructing circuits with Q-Blocks, quantum gates, and control-target operations. Its campaign progresses from the microscopic world to qubits and circuits.', status: 'Private repository' },
      { name: 'Circuit Logic', detail: 'An initiative moving from visual memorization toward computational reasoning and circuit construction through challenges. The documentation reviewed still describes it as planned.', status: 'Private development' },
      { name: 'Quantum Tower Defense', detail: 'A strategy and entertainment initiative with a quantum theme. Design details remain confidential.', status: 'Private development' },
    ],
    methodLabel: 'EDUCATIONAL APPROACH',
    methodTitle: 'From Blocks to Quantum Programming',
    methodTitlePt: 'Do Bloco à Programação Quântica',
    methodBody: 'A visual sequence for building intuition before formalizing mathematics and writing programs. The block-based learning proposal was initially conceived by the author and later refined after recognizing convergence with CPA; authorship of CPA and Bruner’s theories is not attributed to the author.',
    steps: ['Manipulate', 'Visualize', 'Understand', 'Formalize', 'Program'],
    progression: ['Q-Blocks', 'Quantum circuits', 'Linear algebra & Dirac notation', 'Qiskit'],
    hadamard: 'One operation, four representations',
    hadamardStages: [
      { label: 'BLOCK', value: 'H · movable block' },
      { label: 'CIRCUIT', value: '|0⟩ ── H ──' },
      { label: 'MATHEMATICS', value: 'H|0⟩ = (|0⟩ + |1⟩)/√2' },
      { label: 'QISKIT', value: 'qc.h(0)' },
    ],
    cpaLabel: 'PEDAGOGICAL FOUNDATION',
    cpaTitle: 'Concrete · Pictorial · Abstract',
    cpaBody: 'CPA organizes learning through three representations: concrete manipulation, pictorial interpretation and abstract formalization. The QuantumBlocks proposal adapts this progression to quantum computing and adds the transition to circuits and programming. It connects with the enactive, iconic and symbolic modes discussed by Jerome Bruner; this does not claim experimentally validated educational effectiveness.',
    cpaStages: [
      { label: 'CONCRETE', detail: 'Manipulable objects and interactive representations.' },
      { label: 'PICTORIAL', detail: 'Diagrams and visuals connecting action to concept.' },
      { label: 'ABSTRACT', detail: 'Symbols, concepts and equations.' },
    ],
    references: 'References',
    storytellingLabel: 'GAME DESIGN',
    storytellingTitle: 'Narrative-Driven Learning & Game Design',
    storytellingBody: 'In CircuitMemory, storyboards, campaigns and chapters organize the gradual introduction of concepts, challenges and difficulty. The campaign starts with the microscopic world, moves through qubits and gates, then introduces multi-qubit operations and circuits. Visual identity and scientific terminology work alongside the mechanics without exposing the full storyboard.',
    storytellingTags: ['Storyboard and progressive chapters', 'Gradual concept introduction', 'Interactive challenges and difficulty progression', 'Narrative integrated with mechanics'],
    academicLabel: 'RESEARCH PROPOSAL · PPGIE/UFRGS',
    academicTitle: 'Education in quantum technologies',
    academicBody: 'An earlier academic proposal, separate from the current PhD at ITA, discussed introducing quantum technologies and computing in education for young people and teacher training. The plan proposed investigating teacher education, content progression, computational thinking, interdisciplinarity, and scientific and technological literacy, including potential alignment with Brazil’s BNCC curriculum and active learning methods. The full course outline and interventions remain private; validation results are not presented as completed.',
    academicTags: ['Primary, secondary and technical education', 'Teacher education', 'Computational thinking', 'Interdisciplinarity and scientific literacy', 'Potential BNCC alignment'],
    previousLabel: 'EARLIER EXPERIENCE',
    previousTitle: 'Quantum Teleportation',
    previousBody: 'The quantum teleportation experience already featured in the portfolio remains available and predates the expansion into games and educational platforms. Built with Python, Streamlit and Jupyter Notebook, it explores state preparation, the Alice–Bob protocol, measurement, classical communication and final-state verification.',
    openTeleport: 'Open teleportation experience',
    privacy: 'Several applications within this ecosystem are maintained in private repositories to protect intellectual property, educational methods, source code and unpublished game designs. Quantum Balls Brick Breaker is available as a public demonstration.',
    otherLabel: 'ADDITIONAL LEARNING AREAS',
    otherTitle: 'Computing and science for different audiences',
    otherBody: 'Related work also explores post-quantum cryptography, introductory computing for primary education, computational logic for secondary education, progressive circuit learning, and quantum communication and literacy. Names and details of private initiatives are not disclosed.',
    skillsLabel: 'APPLIED SKILLS',
    skillsTitle: 'From idea to interactive experience',
  }

  const skills = pt
    ? ['Engenharia de Software', 'Desenvolvimento de Jogos', 'Arquitetura de Produto', 'Pensamento Computacional', 'Tecnologia Educacional', 'Game Design', 'Computação Científica', 'Aprendizagem Interativa', 'Storytelling', 'Sistemas de Aprendizagem Progressiva', 'Frontend', 'UX Mobile']
    : ['Software Engineering', 'Game Development', 'Product Architecture', 'Computational Thinking', 'Educational Technology', 'Game Design', 'Scientific Computing', 'Interactive Learning', 'Storytelling', 'Progressive Learning Systems', 'Frontend Development', 'Mobile UX']

  return (
    <div className="case-story-content qe-case">
      <section className="case-story-section qe-public">
        <div className="case-content-column">
          <div className="case-story-label">{copy.demoLabel}</div>
          <h2>{copy.demoTitle}</h2>
          <p className="case-story-body">{copy.demoBody}</p>
          <div className="qe-public-panel">
            <span className="qe-live-badge">{pt ? 'DEMONSTRAÇÃO PÚBLICA' : 'PUBLIC DEMO'}</span>
            <strong>{pt ? 'Quantum Balls Brick Breaker está disponível para experimentar.' : 'Quantum Balls Brick Breaker is ready to try.'}</strong>
            <p>{pt ? 'Abra o jogo em uma página própria para interagir com os controles e a campanha.' : 'Open the game on its own page to try the controls and stages.'}</p>
          </div>
          <ul className="qe-game-facts">{copy.demoFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          <p className="qe-note">{copy.note}</p>
          <div className="qe-actions">
            <a className="button" href={gameUrl} target="_blank" rel="noopener noreferrer">{copy.openGame}</a>
            <a className="button button-secondary" href={gameRepository} target="_blank" rel="noopener noreferrer">{copy.source}</a>
          </div>
        </div>
      </section>

      <section className="case-story-section">
        <div className="case-content-column">
          <div className="case-story-label">{copy.privateLabel}</div>
          <h2>{copy.privateTitle}</h2>
          <p className="case-story-body">{copy.privateBody}</p>
          <div className="qe-project-grid">{copy.privateGames.map((game) => (
            <article className="qe-project-card" key={game.name}>
              <span className="qe-status">{game.status}</span>
              <h3>{game.name}</h3>
              {game.name === "Circuit Quantum Memory" && <img className="qe-game-cover" src={educationAsset("circuit-memory-cover.svg")} alt={pt ? "Arte de fundo do Circuit Quantum Memory" : "Circuit Quantum Memory game background artwork"} loading="lazy" decoding="async" />}
              <p>{game.detail}</p>
            </article>
          ))}</div>
        </div>
      </section>

      <section className="case-story-section qe-education-banner">
        <div className="case-content-column">
          <div className="case-story-label">{pt ? 'COMUNICAÇÃO QUÂNTICA · PROJETO EDUCACIONAL' : 'QUANTUM COMMUNICATION · EDUCATIONAL PROJECT'}</div>
          <h2>{pt ? 'Uma experiência interativa para aproximar ciência e aprendizagem' : 'An interactive experience connecting science and learning'}</h2>
          <p className="case-story-body">{pt ? 'O banner documenta uma proposta de aplicativo educacional para introduzir comunicação quântica por etapas interativas. A imagem apresenta o objetivo do projeto sem expor telas de Alice e Bob nem links de repositórios.' : 'This banner documents an educational app proposal for introducing quantum communication through interactive steps. It presents the project goal without exposing Alice and Bob screens or repository links.'}</p>
          <figure className="qe-banner-figure">
            <img src={educationAsset('quantum-communication-banner.svg')} alt={pt ? 'Banner do projeto Interactive Quantum Teleportation App e seu objetivo educacional' : 'Interactive Quantum Teleportation App banner and its educational goal'} loading="lazy" decoding="async" />
            <figcaption>{pt ? 'Recorte do banner educacional original, preservando o título e o objetivo do projeto.' : 'Project banner in focus: the educational objective is visible, while Alice and Bob screens and repository QR codes stay out of view.'}</figcaption>
          </figure>
          <div className="qe-certificate-card">
            <span className="qe-status">{pt ? 'CERTIFICADO · UFSC · 2024' : 'CERTIFICATE · UFSC · 2024'}</span>
            <h3>{pt ? 'Desenvolvimento de Apps Educacionais sobre Comunicação Quântica' : 'Development of Educational Apps about Quantum Communication'}</h3>
            <p>{pt ? 'O certificado registra a apresentação deste trabalho na sessão de pôsteres do VII Workshop de Computação Quântica da Universidade Federal de Santa Catarina, em 2024.' : 'The certificate documents the presentation of this work in the poster session at the VII Quantum Computing Workshop at the Federal University of Santa Catarina, in 2024.'}</p>
            <a href="https://drive.google.com/file/d/1a1lqUwoiqM0VEnr8iPAEngYyk7MuJLrO/view" target="_blank" rel="noopener noreferrer">{pt ? 'Abrir certificado de apresentação do pôster ↗' : 'Open poster presentation certificate ↗'}</a>
          </div>
        </div>
      </section>

      <section className="case-story-section qe-method">
        <div className="case-content-column">
          <div className="case-story-label">{copy.methodLabel}</div>
          <h2>{pt ? copy.methodTitlePt : copy.methodTitle}</h2>
          <p className="case-story-body">{copy.methodBody}</p>
          <ol className="qe-flow">{copy.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol>
          <div className="qe-progression" aria-label={pt ? 'Progressão técnica' : 'Technical progression'}>
            {copy.progression.map((item, index) => <div className="qe-progression-step" key={item}><strong>{item}</strong>{index < copy.progression.length - 1 && <span aria-hidden="true">→</span>}</div>)}
          </div>
          <h3 className="qe-subhead">{copy.hadamard}</h3>
          <div className="qe-hadamard">{copy.hadamardStages.map((stage) => <article key={stage.label}><span>{stage.label}</span><strong>{stage.value}</strong></article>)}</div>
        </div>
      </section>

      <section className="case-story-section qe-cpa">
        <div className="case-content-column">
          <div className="case-story-label">{copy.cpaLabel}</div>
          <h2>{copy.cpaTitle}</h2>
          <div className="qe-cpa-grid">{copy.cpaStages.map((stage) => <article key={stage.label}><strong>{stage.label}</strong><p>{stage.detail}</p></article>)}</div>
          <p className="case-story-body">{copy.cpaBody}</p>
          <div className="qe-reference-links">
            <span>{copy.references}</span>
            <a href="https://nel.moe.edu.sg/la/numeracy/how-can-you-do-it-/using-concrete-pictorial-abstract--cpa--approach/" target="_blank" rel="noopener noreferrer">Singapore MOE · CPA approach ↗</a>
            <a href="https://quantum.cloud.ibm.com/docs/en/guides/circuit-library" target="_blank" rel="noopener noreferrer">IBM Quantum · Circuit Library ↗</a>
          </div>
        </div>
      </section>

      <section className="case-story-section">
        <div className="case-content-column">
          <div className="case-story-label">{copy.storytellingLabel}</div>
          <h2>{copy.storytellingTitle}</h2>
          <p className="case-story-body">{copy.storytellingBody}</p>
          <ul className="qe-tag-list">{copy.storytellingTags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
      </section>

      <section className="case-story-section qe-academic">
        <div className="case-content-column">
          <div className="case-story-label">{copy.academicLabel}</div>
          <h2>{copy.academicTitle}</h2>
          <p className="case-story-body">{copy.academicBody}</p>
          <ul className="qe-tag-list">{copy.academicTags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
      </section>

      <section className="case-story-section qe-contact">
        <div className="case-content-column qe-contact-panel">
          <div className="case-story-label">{pt ? 'PARCERIAS COM ESCOLAS E INSTITUIÇÕES' : 'SCHOOLS AND INSTITUTIONAL PARTNERSHIPS'}</div>
          <h2>{pt ? 'Vamos avaliar uma POC para a sua instituição?' : 'Explore an education pilot for your institution'}</h2>
          <p className="case-story-body">{pt ? 'Escolas e instituições de ensino podem entrar em contato diretamente com Leonardo para conversar sobre uma POC específica: objetivos pedagógicos, público, formato de aplicação e possíveis adaptações de um jogo. Se houver interesse em levar a metodologia a mais turmas ou unidades, o Instituto Foton pode participar da conversa sobre uma implementação mais abrangente e sua possível escala institucional.' : 'Schools and education institutions can contact Leonardo directly to discuss a focused pilot: learning goals, audience, delivery format and possible game adaptations. If there is interest in reaching more classes or campuses, Instituto Foton can join the discussion about a broader implementation and possible institutional scale.'}</p>
          <div className="qe-actions">
            <a className="button" href={contactEmail}>{pt ? 'Falar diretamente com Leonardo' : 'Contact Leonardo directly'}</a>
            <a className="button button-secondary" href={instituteContact} target="_blank" rel="noopener noreferrer">{pt ? 'Conversar com o Instituto Foton' : 'Contact Instituto Foton'}</a>
          </div>
        </div>
      </section>

      <section className="case-story-section">
        <div className="case-content-column">
          <div className="case-story-label">{copy.previousLabel}</div>
          <h2>{copy.previousTitle}</h2>
          <p className="case-story-body">{copy.previousBody}</p>
          <a className="button button-secondary" href={teleportUrl} target="_blank" rel="noopener noreferrer">{copy.openTeleport}</a>
          <p className="qe-privacy">{copy.privacy}</p>
        </div>
      </section>

      <section className="case-story-section">
        <div className="case-content-column">
          <div className="case-story-label">{copy.otherLabel}</div>
          <h2>{copy.otherTitle}</h2>
          <p className="case-story-body">{copy.otherBody}</p>
        </div>
      </section>

      <section className="case-story-section">
        <div className="case-content-column">
          <div className="case-story-label">{copy.skillsLabel}</div>
          <h2>{copy.skillsTitle}</h2>
          <ul className="qe-skills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      </section>
    </div>
  )
}
