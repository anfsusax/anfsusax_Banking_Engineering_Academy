import { useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, Copy, FileCode2, Folder, FolderOpen, Search } from 'lucide-react'

type TreeNode = {
  nome: string
  caminho: string
  tipo: 'pasta' | 'projeto' | 'arquivo' | 'documentacao' | 'config'
  estado: 'fundacao' | 'planejado' | 'em-discussao'
  descricao: string
  filhos?: TreeNode[]
}

const estruturaAtual: TreeNode = {
  nome: 'ANF.SUSAX.Bank', caminho: 'ANF.SUSAX.Bank/', tipo: 'pasta', estado: 'fundacao', descricao: 'Monorepo que concentra gradualmente os projetos do banco.',
  filhos: [
    { nome: 'ANF.SUSAX.Bank.slnx', caminho: 'ANF.SUSAX.Bank.slnx', tipo: 'config', estado: 'em-discussao', descricao: 'Formato de Solution referenciado pelo prompt. Confirmar o formato efetivo do projeto bancário.' },
    { nome: 'README.md', caminho: 'README.md', tipo: 'documentacao', estado: 'planejado', descricao: 'Apresenta o projeto e orienta seu uso.' },
    { nome: 'global.json', caminho: 'global.json', tipo: 'config', estado: 'planejado', descricao: 'Controla a versão do SDK .NET utilizada.' },
    { nome: 'src', caminho: 'src/', tipo: 'pasta', estado: 'fundacao', descricao: 'Organização física da implementação por serviços.',
      filhos: [
        { nome: 'Servicos', caminho: 'src/Servicos/', tipo: 'pasta', estado: 'fundacao', descricao: 'Agrupa os serviços futuros.' ,
          filhos: [
            { nome: 'Clientes', caminho: 'src/Servicos/Clientes/', tipo: 'pasta', estado: 'fundacao', descricao: 'Fundação do contexto Clientes.',
              filhos: [
                { nome: 'ANF.SUSAX.Clientes.Dominio', caminho: 'src/Servicos/Clientes/ANF.SUSAX.Clientes.Dominio/', tipo: 'projeto', estado: 'fundacao', descricao: 'Projeto de domínio citado como fundação atual.' },
              ],
            },
          ],
        },
        { nome: 'tests', caminho: 'tests/', tipo: 'pasta', estado: 'fundacao', descricao: 'Projetos de testes separados por responsabilidade.',
          filhos: [{ nome: 'ANF.SUSAX.Clientes.Dominio.Testes', caminho: 'tests/Servicos/Clientes/ANF.SUSAX.Clientes.Dominio.Testes/', tipo: 'projeto', estado: 'fundacao', descricao: 'Projeto de testes do domínio de Clientes citado na etapa atual.' }],
        },
      ],
    },
  ],
}

const tipoClasses: Record<TreeNode['tipo'], string> = {
  pasta: 'no-pasta',
  projeto: 'no-projeto',
  arquivo: 'no-arquivo',
  documentacao: 'no-documentacao',
  config: 'no-config',
}

function visitarTodos(node: TreeNode, resultado: TreeNode[] = []): TreeNode[] {
  resultado.push(node)
  node.filhos?.forEach((filho) => visitarTodos(filho, resultado))
  return resultado
}

export function SolutionExplorer() {
  const [abertos, setAbertos] = useState(new Set(['ANF.SUSAX.Bank', 'src', 'Servicos', 'Clientes', 'tests']))
  const [selecionado, setSelecionado] = useState<TreeNode>(estruturaAtual)
  const [busca, setBusca] = useState('')

  const todos = useMemo(() => visitarTodos(estruturaAtual), [])
  const resultados = busca
    ? todos.filter((node) => `${node.nome} ${node.caminho}`.toLowerCase().includes(busca.toLowerCase()))
    : todos

  const alternar = (nome: string) => {
    setAbertos((atuais) => {
      const novo = new Set(atuais)
      if (novo.has(nome)) {
        novo.delete(nome)
      } else {
        novo.add(nome)
      }
      return novo
    })
  }

  const copiar = async () => {
    try { await navigator.clipboard.writeText(selecionado.caminho) } catch { /* Clipboard pode estar bloqueado. */ }
  }

  const renderizar = (node: TreeNode, nivel = 0) => {
    const aberto = abertos.has(node.nome)
    const temFilhos = Boolean(node.filhos?.length)
    const visivel = !busca || resultados.some((item) => item.caminho === node.caminho)
    if (!visivel) return null
    return (
      <div key={`${node.caminho}-${nivel}`}>
        <button
          className={`tree-row ${selecionado.caminho === node.caminho ? 'selected' : ''}`}
          style={{ paddingLeft: 10 + nivel * 16 }}
          onClick={() => {
            setSelecionado(node)
            if (temFilhos) alternar(node.nome)
          }}
        >
          {temFilhos ? (aberto ? <ChevronDown size={14} /> : <ChevronRight size={14} />) : <span style={{ width: 14 }} />}
          {temFilhos ? (aberto ? <FolderOpen size={15} /> : <Folder size={15} />) : node.tipo === 'projeto' ? <FileCode2 size={15} /> : <span style={{ width: 15 }} />}
          <span className={tipoClasses[node.tipo]}>{node.nome}</span>
        </button>
        {temFilhos && aberto && node.filhos?.map((filho) => renderizar(filho, nivel + 1))}
      </div>
    )
  }

  return (
    <div className="solution-explorer">
      <div className="explorer-toolbar">
        <label className="search-box"><Search size={15} /><input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Pesquisar na estrutura" /></label>
        <button className="small-button" onClick={() => setAbertos(new Set(todos.filter((node) => node.filhos?.length).map((node) => node.nome)))}>Expandir todos</button>
        <button className="small-button" onClick={() => setAbertos(new Set())}>Recolher todos</button>
      </div>
      <div className="explorer-grid">
        <div className="explorer-tree">{renderizar(estruturaAtual)}</div>
        <aside className="explorer-details">
          <div className="detail-state" data-state={selecionado.estado}>{selecionado.estado.replace('-', ' ')}</div>
          <h3>{selecionado.nome}</h3>
          <code className="path-line">{selecionado.caminho}</code>
          <button className="small-button" onClick={copiar}><Copy size={14} /> Copiar caminho</button>
          <dl>
            <dt>Tipo</dt><dd>{selecionado.tipo}</dd>
            <dt>Responsabilidade</dt><dd>{selecionado.descricao}</dd>
            <dt>Relacionamento</dt><dd>{selecionado.tipo === 'projeto' ? 'Compõe a estrutura do contexto selecionado.' : 'Organiza projetos e documentação dentro do monorepo.'}</dd>
          </dl>
        </aside>
      </div>
    </div>
  )
}
