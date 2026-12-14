import type { BlocoAula, RecursoVisual } from './types'

export const blocosMetodologia: BlocoAula[] = [
  { id: 'metodologia-001', tipo: 'titulo', posicao: 1, aula: 'Nossa metodologia', secao: 'Introdução', estado: 'implementado' },
  { id: 'metodologia-002', tipo: 'fluxograma', posicao: 2, aula: 'Nossa metodologia', secao: 'Fluxograma vertical', estado: 'implementado' },
  { id: 'metodologia-003', tipo: 'comparacao', posicao: 3, aula: 'Nossa metodologia', secao: 'Estratégias', estado: 'implementado' },
  { id: 'metodologia-004', tipo: 'mapa-radial', posicao: 4, aula: 'Nossa metodologia', secao: 'Contas no centro', estado: 'implementado' },
  { id: 'metodologia-005', tipo: 'fluxograma', posicao: 5, aula: 'Nossa metodologia', secao: 'Primeira jornada', estado: 'implementado' },
  { id: 'metodologia-006', tipo: 'checklist', posicao: 6, aula: 'Nossa metodologia', secao: 'Aceitação', estado: 'implementado' },
  { id: 'metodologia-007', tipo: 'simulador', posicao: 7, aula: 'Nossa metodologia', secao: 'Conta digital', estado: 'implementado' },
]

export const recursosMetodologia: RecursoVisual[] = [
  { id: 'rv-metodologia-fluxo', aula: 'Nossa metodologia', secao: 'Fluxograma vertical', descricao: 'Seis etapas conectadas da metodologia vertical.', textoAlternativo: 'Fluxograma da descoberta do problema até o conhecimento consolidado.', tipo: 'componente', posicao: 2 },
  { id: 'rv-contas-radial', aula: 'Nossa metodologia', secao: 'Contas no centro', descricao: 'Mapa radial com Contas no núcleo e capacidades ao redor.', textoAlternativo: 'Diagrama radial com Contas no centro e contextos futuros ao redor.', tipo: 'svg', posicao: 4 },
]
