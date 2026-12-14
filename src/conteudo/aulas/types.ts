export type TipoBlocoAula =
  | 'texto'
  | 'titulo'
  | 'painel'
  | 'imagem'
  | 'ilustracao'
  | 'diagrama'
  | 'fluxograma'
  | 'mapa-radial'
  | 'comparacao'
  | 'tabela'
  | 'codigo'
  | 'simulador'
  | 'checklist'
  | 'linha-do-tempo'
  | 'exercicio'
  | 'prompt'
  | 'observacao'
  | 'conclusao'

export interface BlocoAula {
  id: string
  tipo: TipoBlocoAula
  posicao: number
  aula: string
  secao: string
  titulo?: string
  descricao?: string
  estado: 'implementado' | 'em-discussao' | 'planejado'
}

export interface RecursoVisual {
  id: string
  aula: string
  secao: string
  descricao: string
  textoAlternativo: string
  tipo: 'imagem' | 'svg' | 'componente';
  posicao: number
  fonte?: string
}
