import { useLocation } from 'react-router-dom'
import { SolutionExplorer } from '../components/education/SolutionExplorer'
import { Bug, FileCode2, GitBranch, ShieldAlert } from 'lucide-react'

export function EngineeringCenterPage() {
  const { pathname } = useLocation()
  const isDebugger = pathname.includes('laboratorio-depuracao')
  const isExplorer = pathname.includes('explorador-solution')

  if (isExplorer) {
    return (
      <div className="page education-page">
        <header className="lesson-header"><div className="eyebrow">Central de Engenharia</div><h1>Explorador da Solution</h1></header>
        <SolutionExplorer />
      </div>
    )
  }

  if (isDebugger) {
    return (
      <div className="page education-page">
        <header className="lesson-header"><div className="eyebrow">Simulação didática</div><h1>Laboratório de Depuração</h1><p>Esta interface prepara o estudo do debugger. Ela não conecta e não executa o código C# neste estágio.</p></header>
        <section className="debugger-shell">
          <aside className="debug-files"><h2>Arquivos</h2><span><GitBranch size={14} /> ANF.SUSAX.Bank.slnx</span><span><FileCode2 size={14} /> Clientes.sln</span></aside>
          <div className="debug-code"><h2>Visualizador de código C#</h2><pre>{`// Fluxo real ainda não fornecido\n// Aguarde o pacote de sincronização do domínio Clientes\n\n// F5  Iniciar\n// F9  Breakpoint\n// F10 Próximo passo\n// F11 Entrar no método\n// Shift+F11 Sair do método\n// Shift+F5 Encerrar depuração`}</pre></div>
          <aside className="debug-state"><h2>Estado da execução</h2><p>Fluxo planejado. Nenhum breakpoint ou variável real está ativo.</p></aside>
        </section>
        <section className="debug-output"><Bug size={18} /><div><strong>Resultado da execução</strong><p>Conteúdo aguardando o próximo pacote de sincronização do projeto bancário.</p></div></section>
        <aside className="lesson-note"><ShieldAlert size={16} /> F5 inicia; F9 alterna breakpoint; F10 executa a próxima linha; F11 entra em chamada; Shift+F11 sai do método atual; Shift+F5 encerra.</aside>
      </div>
    )
  }

  return (
    <div className="page education-page">
      <header className="lesson-header"><div className="eyebrow">Central de Engenharia</div><h1>Central de Fluxos e Depuração</h1><p>Os componentes reais serão alimentados somente após evidências fornecidas pelo projeto bancário.</p></header>
      <section className="engineering-cards">
        {['Mapa de classes', 'Fluxos de execução', 'Diagramas de sequência', 'Laboratório de depuração', 'Fluxos de erro', 'Testes automatizados', 'Decisões arquiteturais'].map((titulo) => (
          <article className="lesson-card" key={titulo}><div className="feature-icon"><GitBranch size={18} /></div><h2>{titulo}</h2><p>{titulo === 'Laboratório de depuração' ? 'Preparado como simulação didática.' : 'Planejado até existir evidência real correspondente.'}</p></article>
        ))}
      </section>
    </div>
  )
}
