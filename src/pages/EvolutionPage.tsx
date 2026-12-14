import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { etapasEvolucao } from '../data/sync001'

export function EvolutionPage() {
  const [etapa, setEtapa] = useState(0)
  const atual = etapasEvolucao[etapa]
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Simulador educacional</div>
        <h1>Desenvolvimento incremental</h1>
        <p>Avance pelas etapas sem alterar o estado real da Solution bancária.</p>
      </header>
      <div className="evolution-controls">
        <button className="button secondary" onClick={() => setEtapa((valor) => Math.max(0, valor - 1))} disabled={etapa === 0}><ChevronLeft size={16} /> Etapa anterior</button>
        <strong>{atual.id} — {atual.titulo}</strong>
        <button className="button secondary" onClick={() => setEtapa((valor) => Math.min(etapasEvolucao.length - 1, valor + 1))} disabled={etapa === etapasEvolucao.length - 1}>Próxima etapa <ChevronRight size={16} /></button>
      </div>
      <section className="evolution-stage">
        <div className={`stage-status ${atual.estado}`}>{atual.estado === 'fundacao' ? 'Fundação informada' : atual.estado === 'proxima' ? 'Próxima etapa' : 'Planejado'}</div>
        <h2>Conteúdo da etapa {atual.id}</h2>
        <div className="stage-items">
          {atual.itens.map((item) => <article key={item}>{item}</article>)}
        </div>
      </section>
    </div>
  )
}
