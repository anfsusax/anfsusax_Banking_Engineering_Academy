import { LayoutDashboard, Landmark, Compass, Boxes, GitBranch, FlaskConical, Library, Map, Route, FolderTree, Layers3, Bug, ScrollText, Timer, CheckCircle2 } from 'lucide-react'

export const navigationGroups = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Apresentação', to: '/', icon: Compass },
      { label: 'Como estudar', to: '/como-estudar', icon: Route },
      { label: 'Nossa metodologia', to: '/metodologia', icon: Compass },
      { label: 'Aula 32 — Critérios', to: '/aula-32-criterios-de-aceitacao', icon: CheckCircle2, badge: 'Aguardando' },
      { label: 'Roadmap', to: '/roadmap', icon: Map },
    ],
  },
  {
    title: 'Engenharia do negócio',
    items: [
      { label: 'O mundo bancário', to: '/mundo-bancario', icon: Landmark },
      { label: 'Mapa de capacidades', to: '/capability-map', icon: Boxes, badge: 'Em breve' },
      { label: 'Jornadas bancárias', to: '/jornadas', icon: Route },
    ],
  },
  {
    title: 'Arquitetura',
    items: [
      { label: 'Etapa 001 — Fundação', to: '/fundacao-arquitetura', icon: FolderTree },
      { label: 'Clean Architecture', to: '/clean-architecture', icon: Layers3 },
      { label: 'Mapa de Contextos', to: '/context-map', icon: Map, badge: '11' },
      { label: 'Evolução da Solution', to: '/evolucao-solution', icon: GitBranch },
    ],
  },
  {
    title: 'Domínio Clientes',
    items: [
      { label: 'Descoberta do domínio', to: '/dominio-clientes', icon: Landmark, badge: 'Em discussão' },
      { label: 'Entidades candidatas', to: '/entidades-clientes', icon: Boxes },
    ],
  },
  {
    title: 'Central de Engenharia',
    items: [
      { label: 'Explorador da Solution', to: '/explorador-solution', icon: FolderTree },
      { label: 'Mapa de classes', to: '/mapa-classes', icon: GitBranch, badge: 'Planejado' },
      { label: 'Fluxos e depuração', to: '/central-engenharia', icon: Bug },
      { label: 'Laboratório de depuração', to: '/laboratorio-depuracao', icon: Bug },
      { label: 'Diário de Engenharia', to: '/diario-engenharia', icon: ScrollText },
    ],
  },
  {
    title: 'Estudo',
    items: [
      { label: 'Laboratórios', to: '/laboratorios', icon: FlaskConical },
      { label: 'Exercícios', to: '/exercicios', icon: Timer },
      { label: 'Prompts', to: '/prompts', icon: Library },
      { label: 'Documentação', to: '/documentacao', icon: Library },
    ],
  },
]
