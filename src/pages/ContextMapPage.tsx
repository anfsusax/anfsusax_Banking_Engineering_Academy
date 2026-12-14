import { contextosBancarios } from '../data/sync001'

const grupos = [
  'Fundação cadastral e identidade',
  'Núcleo financeiro',
  'Produtos financeiros',
  'Controles especializados',
]

export function ContextMapPage() {
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Arquitetura alvo · Candidatos</div>
        <h1>Mapa de Contextos</h1>
        <p>Onze contextos únicos organizados em quatro grupos de responsabilidade. Contas e Contabilidade ficam no núcleo financeiro central.</p>
      </header>

      <div className="context-legend">
        <span><i className="legend-dot fundacao" /> Fundação</span>
        <span><i className="legend-dot nucleo" /> Núcleo financeiro</span>
        <span><i className="legend-dot produto" /> Produto</span>
        <span><i className="legend-dot controle" /> Controle</span>
        <span><i className="legend-arrow" /> A → B: A depende de B</span>
      </div>

      <section className="context-groups">
        {grupos.map((grupo) => (
          <article className="context-group" key={grupo}>
            <h2>{grupo}</h2>
            <div className="context-list">
              {contextosBancarios.filter((contexto) => contexto.grupo === grupo).map((contexto) => (
                <div className={`context-card ${contexto.tipo}`} key={contexto.id}>
                  <div className="context-state">{contexto.estado}</div>
                  <h3>{contexto.nome}</h3>
                  <p>{contexto.descricao}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <aside className="lesson-note">
        <strong>Contabilidade inicial:</strong> neste estágio, Contabilidade representa o registro financeiro operacional do banco, não toda a contabilidade institucional.
      </aside>
    </div>
  )
}
