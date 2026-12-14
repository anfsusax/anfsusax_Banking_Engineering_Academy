export type ContextStatus = 'fundacao' | 'nucleo' | 'produto' | 'controle'

export interface ContextoBancario {
  id: string
  nome: string
  grupo: string
  tipo: ContextStatus
  descricao: string
  estado: 'candidato' | 'planejado'
}

export const contextosBancarios: ContextoBancario[] = [
  { id: 'clientes', nome: 'Clientes', grupo: 'Fundação cadastral e identidade', tipo: 'fundacao', descricao: 'Dados cadastrais e relacionamento inicial com o banco.', estado: 'candidato' },
  { id: 'identidade', nome: 'Identidade', grupo: 'Fundação cadastral e identidade', tipo: 'fundacao', descricao: 'Usuário, autenticação futura e permissões.', estado: 'planejado' },
  { id: 'contas', nome: 'Contas', grupo: 'Núcleo financeiro', tipo: 'nucleo', descricao: 'Titularidade, ciclo de vida e disponibilidade de recursos.', estado: 'planejado' },
  { id: 'contabilidade', nome: 'Contabilidade', grupo: 'Núcleo financeiro', tipo: 'nucleo', descricao: 'Registro financeiro operacional e lançamentos em partidas dobradas.', estado: 'planejado' },
  { id: 'pagamentos', nome: 'Pagamentos', grupo: 'Produtos financeiros', tipo: 'produto', descricao: 'Orquestração de pagamentos bancários.', estado: 'planejado' },
  { id: 'pix', nome: 'Pix', grupo: 'Produtos financeiros', tipo: 'produto', descricao: 'Operações Pix e integrações futuras.', estado: 'planejado' },
  { id: 'cartoes', nome: 'Cartões', grupo: 'Produtos financeiros', tipo: 'produto', descricao: 'Produtos e operações relacionadas a cartões.', estado: 'planejado' },
  { id: 'salarios', nome: 'Salários', grupo: 'Produtos financeiros', tipo: 'produto', descricao: 'Processamento futuro de folhas e pagamentos de salários.', estado: 'planejado' },
  { id: 'antifraude', nome: 'Antifraude', grupo: 'Controles especializados', tipo: 'controle', descricao: 'Detecção e avaliação de risco em operações.', estado: 'planejado' },
  { id: 'notificacoes', nome: 'Notificações', grupo: 'Controles especializados', tipo: 'controle', descricao: 'Comunicação de eventos e resultados ao usuário.', estado: 'planejado' },
  { id: 'auditoria', nome: 'Auditoria', grupo: 'Controles especializados', tipo: 'controle', descricao: 'Rastreabilidade de decisões e operações.', estado: 'planejado' },
]

export const etapasEvolucao = [
  { id: '001', titulo: 'Fundação', estado: 'fundacao', itens: ['Solution', 'Domínio de Clientes', 'Testes do domínio', 'Documentação', 'Configurações'] },
  { id: '002', titulo: 'Domínio Clientes', estado: 'proxima', itens: ['Entidade Cliente', 'Identificador', 'Objetos de valor', 'Regras de negócio', 'Eventos de domínio', 'Testes'] },
  { id: '003', titulo: 'Domínio Identidade', estado: 'planejado', itens: ['Identidade do usuário', 'Autenticação futura', 'Permissões'] },
  { id: '004', titulo: 'Domínio Contas', estado: 'planejado', itens: ['Conta bancária', 'Titularidade', 'Ciclo de vida'] },
  { id: '005', titulo: 'Domínio Contabilidade', estado: 'planejado', itens: ['Registros financeiros', 'Lançamentos', 'Partidas dobradas'] },
]

export const promptsSincronizacao = [
  { id: 'PS-001', titulo: 'Criação da Solution', objetivo: 'Organizar a Solution inicial do banco.', projeto: 'Projeto bancário', etapa: '001', categoria: 'Fundação', estado: 'Disponível no diário', conteudo: 'Criar e padronizar a estrutura inicial do projeto ANF SUSAX Bank sem implementar microsserviços futuros.' },
  { id: 'PS-002', titulo: 'Padronização em português', objetivo: 'Adotar linguagem ubíqua em português nos identificadores sem acentos.', projeto: 'Projeto bancário', etapa: '001', categoria: 'Arquitetura', estado: 'Consolidado neste prompt', conteudo: 'Padronizar nomes oficiais dos contextos e explicar a convenção de identificadores técnicos sem acentos.' },
  { id: 'PS-003', titulo: 'Sincronização visual', objetivo: 'Transformar evidências reais em aulas e diagramas.', projeto: 'Site educacional', etapa: '001', categoria: 'Documentação', estado: 'Aplicado nesta atualização', conteudo: 'Atualizar a plataforma a partir de um pacote de sincronização, distinguindo implementado, em discussão e planejado.' },
]
