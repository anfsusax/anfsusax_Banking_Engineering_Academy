import { useState } from 'react'

const exercicios = [
  { pergunta: 'Qual é a diferença principal entre Solution e projeto C#?', alternativas: ['A Solution é um projeto compilável', 'A Solution organiza projetos; o projeto C# compila código', 'São conceitos idênticos'], correta: 1, explicacao: 'A Solution organiza projetos logicamente; o projeto C# define uma unidade de compilação.' },
  { pergunta: 'Quem pode depender do Domínio em uma organização por dependências?', alternativas: ['Aplicação pode depender do Domínio', 'O Domínio depende da API', 'O Domínio depende da Infraestrutura'], correta: 0, explicacao: 'As camadas externas podem conhecer o Domínio; o Domínio não deve depender delas.' },
  { pergunta: 'Por que criar os serviços de forma incremental?', alternativas: ['Para implementar tudo de uma vez', 'Para manter limites e validar cada necessidade', 'Para evitar documentação'], correta: 1, explicacao: 'A evolução incremental evita criar responsabilidades e integrações sem uma necessidade confirmada.' },
  { pergunta: 'Qual é a relação entre Cliente e Usuário nesta discussão?', alternativas: ['São termos sempre equivalentes', 'Cliente representa relacionamento bancário; Usuário representa acesso à identidade', 'Usuário é necessariamente uma conta contábil'], correta: 1, explicacao: 'A distinção evita confundir cadastro bancário com credenciais e acesso.' },
  { pergunta: 'O que F9 faz no Visual Studio?', alternativas: ['Executa o programa até o fim', 'Alterna um breakpoint', 'Sai do método atual'], correta: 1, explicacao: 'F9 alterna um breakpoint na posição atual.' },
]

export function ExercisesPage() {
  const [etapa, setEtapa] = useState(0)
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const atual = exercicios[etapa]
  return (
    <div className="page education-page">
      <header className="lesson-header"><div className="eyebrow">Fixação · Etapa atual</div><h1>Exercícios da fundação</h1></header>
      <section className="exercise-card">
        <span>Questão {etapa + 1} de {exercicios.length}</span>
        <h2>{atual.pergunta}</h2>
        <div className="exercise-options">
          {atual.alternativas.map((alternativa, indice) => (
            <button key={alternativa} className={selecionada === indice ? (indice === atual.correta ? 'correct' : 'incorrect') : ''} onClick={() => setSelecionada(indice)}>{alternativa}</button>
          ))}
        </div>
        {selecionada !== null && (
          <div className={`exercise-feedback ${selecionada === atual.correta ? 'correct' : 'incorrect'}`}>
            <strong>{selecionada === atual.correta ? 'Resposta correta.' : 'Resposta incorreta.'}</strong>
            <p>{atual.explicacao}</p>
          </div>
        )}
        <button className="button primary" disabled={etapa === exercicios.length - 1} onClick={() => { setEtapa((valor) => valor + 1); setSelecionada(null) }}>Próxima questão</button>
      </section>
    </div>
  )
}
