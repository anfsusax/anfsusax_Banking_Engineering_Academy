export function CleanArchitecturePage() {
  const camadas = [
    { nome: 'API', cor: 'ciano', descricao: 'Endpoints, composição da aplicação e configuração de dependências.', estado: 'Planejada nesta organização' },
    { nome: 'Infraestrutura', cor: 'violeta', descricao: 'Persistência e integrações técnicas. Pode depender da Aplicação e do Domínio.', estado: 'Planejada nesta organização' },
    { nome: 'Aplicação', cor: 'azul', descricao: 'Casos de uso, orquestração e contratos internos.', estado: 'Planejada nesta organização' },
    { nome: 'Domínio', cor: 'verde', descricao: 'Entidades, agregados, objetos de valor, invariantes e eventos de domínio.', estado: 'Fundação do contexto Clientes citada nesta etapa' },
    { nome: 'Testes', cor: 'ambar', descricao: 'Validação das regras, comportamentos e proteção contra regressões.', estado: 'Projeto de testes citado nesta etapa' },
  ]

  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Organização interna · Clean Architecture</div>
        <h1>Entendendo a Clean Architecture</h1>
        <p>O núcleo de negócio não conhece detalhes técnicos. As dependências apontam para dentro, a partir das camadas externas.</p>
      </header>

      <section className="clean-diagram" aria-label="Diagrama das camadas da arquitetura">
        {camadas.map((camada) => (
          <article className={`clean-layer ${camada.cor}`} key={camada.nome}>
            <div>
              <h2>{camada.nome}</h2>
              <p>{camada.descricao}</p>
            </div>
            <span>{camada.estado}</span>
          </article>
        ))}
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Direção das dependências</div><h2>O que depende de quê</h2></div>
        </div>
        <div className="dependency-grid">
          <article><strong>Aplicação → Domínio</strong><p>A aplicação usa os tipos e regras do domínio.</p></article>
          <article><strong>Infraestrutura → Aplicação</strong><p>A infraestrutura implementa contratos exigidos pela aplicação.</p></article>
          <article><strong>API → Aplicação</strong><p>A API expõe casos de uso para o mundo externo.</p></article>
          <article><strong>API → Infraestrutura</strong><p>A API apenas compõe as implementações concretas.</p></article>
          <article><strong>Domínio → outras camadas</strong><p>Não depende; esta é a regra central que queremos preservar.</p></article>
        </div>
      </section>
      <aside className="lesson-note">Nesta atualização existe somente a fundação indicada do projeto de Domínio de Clientes e seu projeto de testes. APIs, aplicação e infraestrutura não devem ser apresentadas como implementadas.</aside>
    </div>
  )
}
