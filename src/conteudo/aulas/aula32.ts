import type { BlocoAula, RecursoVisual } from './types'

export const blocosAula32: BlocoAula[] = [
  { id: 'aula32-001', tipo: 'painel', posicao: 1, aula: 'Aula 32', secao: 'Resultado da etapa anterior', estado: 'implementado' },
  { id: 'aula32-002', tipo: 'comparacao', posicao: 2, aula: 'Aula 32', secao: 'Compilar não significa funcionar', estado: 'implementado' },
  { id: 'aula32-003', tipo: 'fluxograma', posicao: 3, aula: 'Aula 32', secao: 'Da necessidade ao teste', estado: 'implementado' },
  { id: 'aula32-004', tipo: 'tabela', posicao: 4, aula: 'Aula 32', secao: 'Decisões de negócio', estado: 'implementado' },
  { id: 'aula32-005', tipo: 'diagrama', posicao: 5, aula: 'Aula 32', secao: 'Given, When, Then', estado: 'implementado' },
  { id: 'aula32-006', tipo: 'simulador', posicao: 6, aula: 'Aula 32', secao: 'Cenários bancários', estado: 'implementado' },
  { id: 'aula32-007', tipo: 'tabela', posicao: 7, aula: 'Aula 32', secao: 'Matriz CA', estado: 'implementado' },
  { id: 'aula32-008', tipo: 'diagrama', posicao: 8, aula: 'Aula 32', secao: 'Rastreabilidade', estado: 'implementado' },
  { id: 'aula32-009', tipo: 'exercicio', posicao: 9, aula: 'Aula 32', secao: 'Entrevista', estado: 'implementado' },
]

export const recursosAula32: RecursoVisual[] = [
  { id: 'rv-a32-regras', aula: 'Aula 32', secao: 'Decisões provisórias', descricao: 'Tabela interativa das decisões BR-011 a BR-017.', textoAlternativo: 'Tabela com regras provisórias de idade, contas, tipos, identificação, cadastro, elegibilidade e titularidade.', tipo: 'componente', posicao: 4 },
  { id: 'rv-a32-rastreabilidade', aula: 'Aula 32', secao: 'Rastreabilidade', descricao: 'Fluxo vertical US-001 até teste automatizado.', textoAlternativo: 'Diagrama vertical ligando necessidade, regra, critério, implementação e teste.', tipo: 'componente', posicao: 8 },
]
