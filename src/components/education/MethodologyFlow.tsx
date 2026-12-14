import { Banknote, Boxes, Layers3, Code2, ShieldCheck, GraduationCap } from 'lucide-react'
import { metodologiaEtapas } from '../../data/metodologia'

const icones = [Banknote, Boxes, Layers3, Code2, ShieldCheck, GraduationCap]

export function MethodologyFlow() {
  return (
    <section className="methodology-flow" aria-label="Fluxograma da metodologia vertical">
      {metodologiaEtapas.map((etapa, indice) => {
        const Icon = icones[indice]
        return (
          <div className="methodology-step-wrap" key={etapa.numero}>
            <article className={`methodology-step ${etapa.cor}`}>
              <div className="methodology-icon"><Icon size={20} /></div>
              <div>
                <span>ETAPA {etapa.numero}</span>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </div>
            </article>
            {indice < metodologiaEtapas.length - 1 && <div className="methodology-arrow" aria-hidden="true">↓</div>}
          </div>
        )
      })}
    </section>
  )
}
