import { useState } from 'react'
import { CreditCard, RotateCcw } from 'lucide-react'

type Movimento = { tipo: 'Depósito' | 'Saque'; valor: number }

export function AccountSimulator() {
  const [saldo, setSaldo] = useState(0)
  const [valor, setValor] = useState('')
  const [mensagem, setMensagem] = useState('Conta fictícia pronta.')
  const [movimentos, setMovimentos] = useState<Movimento[]>([])

  const valorEmCentavos = () => {
    const normalizado = valor.replace(',', '.')
    const numero = Number(normalizado)
    return Number.isFinite(numero) ? Math.round(numero * 100) : 0
  }

  const deposito = () => {
    const centavos = valorEmCentavos()
    if (centavos <= 0) { setMensagem('Informe um valor válido maior que zero.'); return }
    setSaldo((atual) => atual + centavos)
    setMovimentos((atuais) => [{ tipo: 'Depósito', valor: centavos }, ...atuais])
    setMensagem('Depósito realizado na simulação.')
    setValor('')
  }

  const saque = () => {
    const centavos = valorEmCentavos()
    if (centavos <= 0) { setMensagem('Informe um valor válido maior que zero.'); return }
    if (centavos > saldo) { setMensagem('Saque recusado: o valor supera o saldo disponível.'); return }
    setSaldo((atual) => atual - centavos)
    setMovimentos((atuais) => [{ tipo: 'Saque', valor: centavos }, ...atuais])
    setMensagem('Saque realizado na simulação.')
    setValor('')
  }

  const reiniciar = () => {
    setSaldo(0)
    setValor('')
    setMovimentos([])
    setMensagem('Conta fictícia reiniciada.')
  }

  const formato = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <section className="simulator-grid">
      <div className="bank-card">
        <div className="bank-card-brand"><CreditCard size={20} /><strong>ANF SUSAX</strong></div>
        <div className="bank-card-owner"><span>Titular</span><strong>Carlos Silva</strong></div>
        <div className="bank-card-meta"><div><span>Agência</span><strong>0001</strong></div><div><span>Conta</span><strong>000001</strong></div></div>
        <div className="bank-card-status"><span>SITUAÇÃO ATIVA</span><strong>{formato(saldo)}</strong></div>
      </div>
      <div className="simulator-panel">
        <div className="simulator-message">{mensagem}</div>
        <label>Valor em reais
          <input inputMode="decimal" value={valor} onChange={(event) => setValor(event.target.value)} placeholder="0,00" />
        </label>
        <div className="simulator-actions">
          <button className="button primary" onClick={deposito}>Depositar</button>
          <button className="button secondary" onClick={saque}>Sacar</button>
          <button className="icon-button" aria-label="Reiniciar simulação" onClick={reiniciar}><RotateCcw size={17} /></button>
        </div>
        <div className="statement">
          <h3>Extrato da simulação</h3>
          {movimentos.length === 0 ? <p>Nenhum movimento ainda.</p> : movimentos.map((movimento, indice) => (
            <div key={`${movimento.tipo}-${indice}`}><span>{movimento.tipo}</span><strong className={movimento.tipo === 'Depósito' ? 'positive' : 'negative'}>{movimento.tipo === 'Depósito' ? '+' : '-'} {formato(movimento.valor)}</strong></div>
          ))}
        </div>
      </div>
    </section>
  )
}
