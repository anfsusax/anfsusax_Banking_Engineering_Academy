import { useState } from 'react'
import { Copy, Search } from 'lucide-react'
import { promptsSincronizacao } from '../data/sync001'

export function PromptsPage() {
  const [filtro, setFiltro] = useState('Todos')
  const [copiado, setCopiado] = useState('')
  const filtros = ['Todos', 'Fundação', 'Arquitetura', 'Documentação']
  const visiveis = filtro === 'Todos' ? promptsSincronizacao : promptsSincronizacao.filter((prompt) => prompt.categoria === filtro)
  const copiar = async (conteudo: string, id: string) => {
    try { await navigator.clipboard.writeText(conteudo); setCopiado(id) } catch { setCopiado('') }
  }

  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Biblioteca de prompts</div>
        <h1>Prompts de engenharia</h1>
        <p>Prompts organizados por finalidade. Conteúdos reconstruídos são identificados como tal e não apresentados como transcrição exata.</p>
      </header>
      <div className="filter-row">
        <label className="search-box"><Search size={15} /><span>Filtrar</span></label>
        {filtros.map((item) => <button key={item} className={`filter-button ${filtro === item ? 'active' : ''}`} onClick={() => setFiltro(item)}>{item}</button>)}
      </div>
      <section className="prompt-grid">
        {visiveis.map((prompt) => (
          <article className="prompt-card" key={prompt.id}>
            <div className="prompt-meta"><span>{prompt.id}</span><span>{prompt.etapa}</span></div>
            <h2>{prompt.titulo}</h2>
            <p>{prompt.objetivo}</p>
            <dl><dt>Projeto</dt><dd>{prompt.projeto}</dd><dt>Estado</dt><dd>{prompt.estado}</dd></dl>
            <button className="button secondary" onClick={() => copiar(prompt.conteudo, prompt.id)}>
              <Copy size={15} /> {copiado === prompt.id ? 'Copiado' : 'Copiar conteúdo'}
            </button>
          </article>
        ))}
      </section>
    </div>
  )
}
