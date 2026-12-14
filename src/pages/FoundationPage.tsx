import { SolutionExplorer } from '../components/education/SolutionExplorer'
import { Blocks, FolderTree, GitFork, Layers3, Library, Package } from 'lucide-react'

export function FoundationPage() {
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Etapa 001 · Fundação</div>
        <h1>Fundação da arquitetura</h1>
        <p>Organizar a Solution antes da implementação evita limites vagos, referências incorretas e crescimento acidental do banco.</p>
      </header>

      <section className="lesson-grid">
        {[
          { icon: Library, title: 'Solution', text: 'Coleção lógica de projetos que pertencem a uma solução de desenvolvimento.' },
          { icon: Package, title: 'Projeto C#', text: 'Unidade compilável que produz uma biblioteca, um executável ou um conjunto de testes.' },
          { icon: FolderTree, title: 'Class Library', text: 'Tipo de projeto destinado a compartilhar código reutilizável dentro dos limites definidos.' },
          { icon: Layers3, title: 'Namespace', text: 'Organiza tipos e evita colisões de nomes no código em português.' },
          { icon: GitFork, title: 'Referência', text: 'Define quais projetos podem utilizar tipos publicados por outros projetos.' },
          { icon: Blocks, title: 'Solution Folder', text: 'Organização lógica que ajuda a enxergar projetos sem alterar o sistema de arquivos.' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <article className="lesson-card" key={item.title}>
              <div className="feature-icon"><Icon size={18} /></div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          )
        })}
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Estrutura educacional</div><h2>Explorador da Solution</h2></div>
          <p>Conteúdo baseado no modelo desejado informado neste estágio. O formato e os projetos reais devem ser confirmados pelo pacote de sincronização do banco.</p>
        </div>
        <SolutionExplorer />
      </section>
    </div>
  )
}
