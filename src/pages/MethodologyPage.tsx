import { UserRound } from 'lucide-react'
import { MethodologyFlow } from '../components/education/MethodologyFlow'
import { AccountsRadialMap } from '../components/education/AccountsRadialMap'
import { AcceptanceChecklist } from '../components/education/AcceptanceChecklist'
import { AccountSimulator } from '../components/education/AccountSimulator'
import { roadmapProblemas, tecnologiasAprendizagem } from '../data/metodologia'

export function MethodologyPage() {
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Nossa metodologia de engenharia</div>
        <h1>Um problema de negócio, um contexto delimitado, uma pequena fatia funcional e um resultado verificável.</h1>
        <p>Estamos mudando de uma estratégia horizontal, que tenta construir tudo antecipadamente, para uma estratégia vertical, que entrega uma jornada bancária pequena e completa antes de avançar.</p>
      </header>

      <MethodologyFlow />

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Estratégias</div><h2>Do horizontal ao vertical</h2></div>
        </div>
        <div className="strategy-comparison">
          <article className="strategy old">
            <h3>Estratégia anterior</h3>
            <ul><li>Construir todo Clientes.</li><li>Construir toda Identidade.</li><li>Construir todo Contas.</li><li>Construir toda Contabilidade.</li><li>Construir todo Pagamentos.</li></ul>
            <strong>Resultado: banco funcional somente muito depois.</strong>
          </article>
          <article className="strategy new">
            <h3>Nova estratégia</h3>
            <ul><li>Definir serviço de Contas.</li><li>Identificar necessidades.</li><li>Construir o mínimo necessário.</li><li>Integrar e testar.</li><li>Entregar uma jornada completa.</li></ul>
            <strong>Resultado: banco funcional desde as primeiras entregas.</strong>
          </article>
        </div>
        <div className="concept-chips">
          <article><strong>Vertical Slice</strong><span>Cruza o fluxo necessário sem construir camadas isoladas no vazio.</span></article>
          <article><strong>Walking Skeleton</strong><span>Mínimo funcional que prova o caminho completo da entrega.</span></article>
          <article><strong>YAGNI</strong><span>Não antecipar capacidade sem uma necessidade concreta.</span></article>
          <article><strong>Arquitetura evolutiva</strong><span>Crescer a arquitetura à medida que novos problemas aparecem.</span></article>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Contas, o coração do banco</div><h2>Mapa radial de capacidades</h2></div>
          <p>As conexões futuras mostram possibilidades de relacionamento e não representam dependências técnicas formais.</p>
        </div>
        <AccountsRadialMap />
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Primeiro problema bancário</div><h2>Entrega 001 — Abrir uma conta bancária</h2></div>
        </div>
        <article className="client-story">
          <div className="feature-icon"><UserRound size={18} /></div>
          <div><h3>Carlos Silva</h3><p>Cliente fictício que deseja abrir sua primeira conta no ANF SUSAX.</p></div>
        </article>
        <div className="journey-flow">
          <span>Cadastrar Cliente</span><i>→</i><span>Abrir Conta</span><i>→</i><span>Consultar Conta</span>
        </div>
        <p className="journey-explanation">Essa é uma jornada pequena, completa e verificável. Nesta entrega candidata, Clientes identifica o titular e fornece elegibilidade cadastral; Contas abre, identifica e consulta a conta bancária.</p>
        <div className="journey-table">
          <div><strong>Clientes</strong><span>Identificar o titular e fornecer sua elegibilidade cadastral.</span></div>
          <div><strong>Contas</strong><span>Abrir, identificar e consultar a conta bancária.</span></div>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Resultado esperado</div><h2>Conta fictícia aberta com sucesso</h2></div>
        </div>
        <div className="expected-card">
          <div className="expected-main"><span>Titular</span><strong>Carlos Silva</strong><div><small>Agência 0001</small><small>Conta 000001</small></div></div>
          <div className="expected-status"><span>Situação</span><strong>Ativa</strong><span>Saldo inicial</span><strong>R$ 0,00</strong><em>Conta aberta com sucesso</em></div>
        </div>
        <aside className="lesson-note">Este cartão representa o resultado esperado e não uma conta criada pelo backend.</aside>
      </section>

      <AcceptanceChecklist />

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Simulação independente</div><h2>Simulador bancário educacional</h2></div>
        </div>
        <AccountSimulator />
        <aside className="lesson-note">A simulação não está conectada ao backend e usa centavos inteiros para os cálculos de valores.</aside>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Roadmap por problemas resolvidos</div><h2>Sequência candidata de entregas</h2></div>
        </div>
        <div className="problem-roadmap">
          {roadmapProblemas.map((item) => (
            <article key={item.id}>
              <span>{item.id}</span><h3>{item.problema}</h3><p><strong>Resultado:</strong> {item.resultado}</p><p><strong>Contextos:</strong> {item.contextos}</p><em>{item.estado}</em>
            </article>
          ))}
        </div>
        <aside className="lesson-note">Esta sequência poderá evoluir. Controles de segurança, integridade financeira e autorização devem existir antes das operações que deles dependam.</aside>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Tecnologia com necessidade concreta</div><h2>Quando aprenderemos cada tecnologia</h2></div>
        </div>
        <div className="technology-table">
          {tecnologiasAprendizagem.map(([tecnologia, necessidade]) => (
            <div key={tecnologia}><strong>{tecnologia}</strong><span>{necessidade}</span></div>
          ))}
        </div>
      </section>

      <section className="lesson-section learning-experience">
        <h2>Nossa experiência de aprendizado</h2>
        <div className="learning-top">NOSSA CONVERSA <span>Descoberta, explicações, imagens e decisões.</span></div>
        <div className="learning-prompts">
          <article className="prompt-net"><strong>Prompt .NET</strong><span>Construção do banco.</span></article>
          <article className="prompt-react"><strong>Prompt React</strong><span>Construção da aula.</span></article>
        </div>
        <div className="learning-result">CONHECIMENTO CONSOLIDADO <span>Código funcional + ensino visual + testes + depuração.</span></div>
      </section>
    </div>
  )
}
