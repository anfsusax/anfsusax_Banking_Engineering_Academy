import { useState } from 'react'
import { Building2 } from 'lucide-react'

const participantes = [
  ['Clientes', 'ciano'], ['Identidade', 'futuro'], ['Pagamentos', 'futuro'],
  ['Pix', 'futuro'], ['Cartões', 'futuro'], ['Investimentos', 'futuro'],
  ['Empréstimos', 'futuro'], ['Salários', 'futuro'], ['Notificações', 'futuro'],
  ['Auditoria', 'futuro'], ['Antifraude', 'futuro'], ['Contabilidade', 'futuro'],
]

export function AccountsRadialMap() {
  const [ativo, setAtivo] = useState('Contas')
  return (
    <section className="radial-section" aria-label="Mapa radial do núcleo Contas">
      <svg className="radial-lines" viewBox="0 0 700 520" aria-hidden="true">
        {participantes.map((_, indice) => {
          const angulo = (indice / participantes.length) * Math.PI * 2 - Math.PI / 2
          const x = 350 + Math.cos(angulo) * 250
          const y = 260 + Math.sin(angulo) * 190
          return <line key={indice} x1="350" y1="260" x2={x} y2={y} className={indice === 0 ? 'radial-line-active' : 'radial-line'} />
        })}
      </svg>
      <button className={`radial-center ${ativo === 'Contas' ? 'active' : ''}`} onClick={() => setAtivo('Contas')}>
        <Building2 size={28} />
        <strong>CONTAS</strong>
        <span>NÚCLEO DO BANCO</span>
      </button>
      {participantes.map(([nome, tipo], indice) => {
        const angulo = (indice / participantes.length) * Math.PI * 2 - Math.PI / 2
        const left = 50 + Math.cos(angulo) * 35.7
        const top = 50 + Math.sin(angulo) * 36.5
        return (
          <button
            key={nome}
            className={`radial-node ${tipo}`}
            style={{ left: `${left}%`, top: `${top}%` }}
            onClick={() => setAtivo(nome)}
            aria-pressed={ativo === nome}
          >
            {nome}
          </button>
        )
      })}
      <div className="radial-selection">Selecionado: <strong>{ativo}</strong></div>
    </section>
  )
}
