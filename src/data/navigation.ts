import { LayoutDashboard, Landmark, Compass, Boxes, GitBranch, FlaskConical, Library, Map, Route } from 'lucide-react'

export const navigationGroups = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Apresentação', to: '/', icon: Compass },
      { label: 'Como estudar', to: '/como-estudar', icon: Route },
      { label: 'Roadmap', to: '/roadmap', icon: Map },
    ],
  },
  {
    title: 'Engenharia do negócio',
    items: [
      { label: 'O mundo bancário', to: '/mundo-bancario', icon: Landmark },
      { label: 'Capability Map', to: '/capability-map', icon: Boxes, badge: 'Em breve' },
      { label: 'Jornadas bancárias', to: '/jornadas', icon: Route },
    ],
  },
  {
    title: 'Arquitetura',
    items: [
      { label: 'Visão geral', to: '/arquitetura', icon: GitBranch },
      { label: 'Microsserviços', to: '/microsservicos', icon: Boxes, badge: '11' },
      { label: 'Context Map', to: '/context-map', icon: Map, badge: 'Em breve' },
    ],
  },
  {
    title: 'Laboratórios',
    items: [
      { label: 'Meus laboratórios', to: '/laboratorios', icon: FlaskConical },
      { label: 'Documentação', to: '/documentacao', icon: Library },
    ],
  },
]
