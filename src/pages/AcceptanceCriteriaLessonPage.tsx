import { useState } from 'react'
import { CheckCircle2, ChevronDown, ChevronUp, CircleAlert, UserRound } from 'lucide-react'
import { criteriosAbertura, regrasBancarias } from '../data/aula32'

export function AcceptanceCriteriaLessonPage() {
  const [regraAberta, setRegraAberta] = useState<string | null>('BR-016')

  return (
    <div className="page education-page aula32-page">
      <header className="lesson-header">
        <div className="eyebrow">Módulo 01 V7 · Aula 32</div>
        <h1>Critérios de aceitação</h1>
        <p>Esta aula organiza o que precisa ser aprovado e comprovado antes da implementação da abertura de conta.</p>
        <div className="pending-status"><CircleAlert size={16} /> Aguardando aprovação das regras de negócio</div>
      </header>

      <section className="lesson-section" aria-labelledby="resultado-etapa">
        <div className="section-head">
          <div><div className="eyebrow">Resultado da etapa anterior</div><h2 id="resultado-etapa">Painel do estágio atual</h2></div>
        </div>
        <div className="stage-report-grid">
          <article><span>38</span><strong>testes aprovados</strong><small>Conforme relatório do agente; não reexecutado neste site</small></article>
          <article><span>0</span><strong>erros e avisos de compilação</strong><small>Resultado reportado pelo agente</small></article>
          <article><span>7</span><strong>projetos existentes</strong><small>Quantidade reportada</small></article>
          <article><span>5</span><strong>diagramas conceituais</strong><small>Inventário reportado</small></article>
          <article><span>7</span><strong>decisões de negócio pendentes</strong><small>BR-011 a BR-017</small></article>
        </div>
        <div className="verification-note">
          <strong>Natureza dos resultados</strong>
          <p>Os valores acima são resultados reportados pelo agente da etapa anterior. Esta plataforma não independemente verificou compilação, testes ou quantidade de projetos.</p>
        </div>
        <div className="limitations-row">
          {[
            'Mermaid ainda não renderizado.',
            'Ausência de depuração observada.',
            'Cliente não elegível sem teste correspondente.',
          ].map((item) => <span key={item}><CircleAlert size={14} /> {item}</span>)}
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Limites da validação</div><h2>Compilar não significa funcionar corretamente</h2></div>
        </div>
        <div className="validation-comparison">
          <article className="validation-card technical">
            <div className="validation-label">Validação técnica</div>
            <strong>38 testes aprovados</strong>
            <p>Indica que os testes disponíveis passaram no relatório fornecido. Não comprova sozinho as regras reais do negócio.</p>
          </article>
          <article className="validation-card business">
            <div className="validation-label">Validação de negócio</div>
            <strong>7 decisões pendentes</strong>
            <p>Regras provisórias ainda exigem aprovação explícita antes de serem tratadas como comportamento correto.</p>
          </article>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Da necessidade ao teste</div><h2>A cadeia de evidências</h2></div>
        </div>
        <div className="acceptance-flow" aria-label="Fluxograma da necessidade até o teste automatizado">
          {[
            ['1', 'Necessidade do negócio', 'azul'],
            ['2', 'Regra de negócio', 'ciano'],
            ['3', 'Critério de aceitação', 'roxo'],
            ['4', 'Implementação em C#', 'azul'],
            ['5', 'Teste automatizado', 'verde'],
          ].map(([numero, titulo, cor], indice) => (
            <div className="acceptance-flow-step-wrap" key={numero}>
              <article className={`acceptance-flow-step ${cor}`}>
                <span>{numero}</span>
                <strong>{titulo}</strong>
              </article>
              {indice < 4 && <div className="acceptance-arrow" aria-hidden="true">↓</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Decisões de negócio</div><h2>Regras provisórias BR-011 a BR-017</h2></div>
          <p>Selecione uma regra para visualizar sua descrição. Todas permanecem provisórias até aprovação explícita.</p>
        </div>
        <div className="business-rules-table">
          {regrasBancarias.map((regra) => {
            const aberto = regraAberta === regra.id
            return (
              <article className={`business-rule ${aberto ? 'open' : ''}`} key={regra.id}>
                <button type="button" onClick={() => setRegraAberta(aberto ? null : regra.id)} aria-expanded={aberto}>
                  <span className="rule-id">{regra.id}</span>
                  <strong>{regra.titulo}</strong>
                  <span className="rule-status">{regra.estado}</span>
                  {aberto ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {aberto && <p>{regra.descricao}</p>}
              </article>
            )
          })}
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Given, When, Then</div><h2>Cenário legível antes da implementação</h2></div>
        </div>
        <div className="gwt-flow">
          {[
            ['DADO', 'ciano', 'O contexto inicial, o cliente e os dados disponíveis antes da ação.'],
            ['QUANDO', 'amber', 'A ação ou evento que inicia o comportamento observado.'],
            ['ENTÃO', 'verde', 'O resultado esperado e o que deve ser comprovado após a ação.'],
          ].map(([titulo, cor, descricao], indice) => (
            <div className="gwt-step-wrap" key={titulo}>
              <article className={`gwt-card ${cor}`}>
                <span>{titulo}</span>
                <p>{descricao}</p>
              </article>
              {indice < 2 && <div className="gwt-arrow" aria-hidden="true">→</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Cenários bancários conceituais</div><h2>Carlos Silva e a abertura de conta</h2></div>
        </div>
        <div className="a32-cenarios-grid">
          <article className="carlos-card">
            <div className="carlos-avatar"><UserRound size={30} /></div>
            <div>
              <span>Cliente conceitual</span>
              <h3>Carlos Silva</h3>
              <p>Elegibilidade e dados bancários sujeitos à aprovação das regras.</p>
            </div>
            <div className="concept-account">
              <span>Agência</span><strong>0001</strong>
              <span>Conta</span><strong>000001</strong>
              <span>Saldo inicial</span><strong>R$ 0,00</strong>
              <em>Conta conceitualmente aberta</em>
            </div>
          </article>

          <article className="eligibility-flow" aria-label="Fluxograma conceitual de elegibilidade">
            <h3>Decisão de elegibilidade</h3>
            <div className="eligibility-start">Cliente solicita abertura</div>
            <div className="eligibility-diamond">Dados e regras atendidos?</div>
            <div className="eligibility-paths">
              <div className="eligibility-yes"><strong>SIM</strong><span>Validar dados → Gerar conta → Saldo R$ 0,00</span></div>
              <div className="eligibility-no"><strong>NÃO</strong><span>Recusar abertura → Não persistir conta</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Matriz de critérios</div><h2>Critérios candidatos CA-001 a CA-011</h2></div>
          <p>Nenhum critério está marcado como validado sem evidência correspondente.</p>
        </div>
        <div className="a32-table-wrap">
          <table className="a32-table">
            <caption>Candidatos a critérios de aceitação da abertura de conta</caption>
            <thead><tr><th scope="col">ID</th><th scope="col">Critério candidato</th><th scope="col">Estado da evidência</th></tr></thead>
            <tbody>
              {criteriosAbertura.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.id}</th>
                  <td>{item.criterio}</td>
                  <td><span className="not-evidenced"><CircleAlert size={13} /> {item.evidência}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Rastreabilidade</div><h2>Da necessidade à evidência técnica</h2></div>
        </div>
        <div className="traceability-flow" aria-label="Cadeia de rastreabilidade US-001 até o teste automatizado">
          {[
            ['US-001', 'Necessidade'],
            ['BR-016', 'Elegibilidade'],
            ['CA-003', 'Critério'],
            ['C#', 'Implementação'],
            ['Teste', 'Evidência'],
          ].map(([valor, rotulo], indice) => (
            <div className="traceability-step-wrap" key={valor}>
              <article><strong>{valor}</strong><span>{rotulo}</span></article>
              {indice < 4 && <div aria-hidden="true">↓</div>}
            </div>
          ))}
        </div>
        <p className="traceability-explanation">A rastreabilidade conecta o motivo de negócio, a regra provisória, o critério observável, a implementação e a evidência do teste. Ausência de implementação ou teste não deve ser apresentada como validação.</p>
      </section>

      <section className="lesson-section interview-card">
        <div className="interview-q"><span>Preparação para entrevistas</span><h2>Pergunta</h2><p>Qual é a diferença entre regra de negócio, critério de aceitação e teste automatizado?</p></div>
        <div className="interview-a"><h2>Resposta estruturada</h2><p><strong>Regra de negócio:</strong> define a decisão que o banco adota.</p><p><strong>Critério de aceitação:</strong> transforma essa decisão em comportamento observável.</p><p><strong>Teste automatizado:</strong> comprova tecnicamente que uma implementação produziu o comportamento esperado.</p></div>
      </section>

      <aside className="lesson-note aula32-final-note">
        <CheckCircle2 size={16} />
        A Aula 32 permanece identificada como aguardando aprovação das regras de negócio. Exemplos bancários são conceituais e não representam contas ou implementações reais.
      </aside>
    </div>
  )
}
