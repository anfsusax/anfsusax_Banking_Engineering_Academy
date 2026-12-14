import { useState } from 'react'
import { readStorage, writeStorage } from '../../lib/storage'

const criterios = [
  'Cadastrar um cliente com dados válidos.',
  'Rejeitar cadastro com dados obrigatórios inválidos.',
  'Abrir uma conta para titular elegível.',
  'Rejeitar abertura para titular inexistente.',
  'Gerar identificação única para a conta.',
  'Iniciar a conta com situação válida e saldo zero.',
  'Persistir e recuperar a conta.',
  'Executar a jornada completa localmente.',
  'Comprovar comportamentos com testes.',
  'Documentar o fluxo de execução e depuração.',
  'Atualizar o site educacional.',
]

export function AcceptanceChecklist() {
  const [concluidos, setConcluidos] = useState<string[]>(() => readStorage<string[]>('acceptanceChecklist', []))
  const alterar = (criterio: string) => {
    setConcluidos((atuais) => {
      const novo = atuais.includes(criterio) ? atuais.filter((item) => item !== criterio) : [...atuais, criterio]
      writeStorage('acceptanceChecklist', novo)
      return novo
    })
  }
  const progresso = Math.round((concluidos.length / criterios.length) * 100)

  return (
    <section className="acceptance-card">
      <div className="acceptance-head">
        <div><div className="eyebrow">Critérios de aceitação</div><h2>Checklist da primeira jornada</h2></div>
        <strong>{concluidos.length}/{criterios.length} · {progresso}%</strong>
      </div>
      <div className="progress-track"><span style={{ width: `${progresso}%` }} /></div>
      <div className="acceptance-list">
        {criterios.map((criterio) => (
          <label key={criterio}>
            <input type="checkbox" checked={concluidos.includes(criterio)} onChange={() => alterar(criterio)} />
            <span>{criterio}</span>
          </label>
        ))}
      </div>
      <p className="checklist-note">Estas marcações representam o progresso individual do aluno, não evidências de implementação do backend bancário.</p>
    </section>
  )
}
