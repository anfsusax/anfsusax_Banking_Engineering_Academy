# AGENTS - ANF SUSAX Banking Engineering Academy

## Visao do produto
O projeto ensina engenharia de software bancaria por uma jornada progressiva, do negocio a microsservicos.
Nesta fase inicial existe apenas o site educacional. Backend bancario nao faz parte desta entrega.

## Stack tecnologica
- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Motion
- Vitest e React Testing Library

## Organizacao do codigo
- `src/app`: configuracao da aplicacao
- `src/components`: componentes visuais reutilizaveis
- `src/pages`: paginas de rota
- `src/data`: dados de navegacao e catalogos
- `src/lib`: utilitarios e persistencia
- `src/test`: testes
- `public/images`: imagens futuras organizadas por dominio
- `docs`: documentacao viva futura

## Convencoes
- Componentes React em PascalCase.
- Arquivos de utilidade em camelCase.
- Dados centralizados, sem duplicacao entre paginas.
- Rotas e labels criados a partir de dados tipados.
- Nao apresentar recursos futuros como concluidos.

## Identidade visual
- Fundo principal: `#061426`
- Fundo secundario: `#0B2039`
- Superficie: `#102A46`
- Azul: `#2563EB`
- Ciano: `#22D3EE`
- Verde: `#10B981`
- Roxo: `#8B5CF6`
- Ambar: `#F59E0B`
- Texto: `#F8FAFC`
- Muted: `#94A3B8`

## Fontes de conteudo
Conteudo real em componentes e data files nesta fase. Catalogos futuros devem viver em JSON ou TypeScript tipado.

## Documentacao
Decisoes arquiteturais devem ser registradas em ADRs nas proximas entregas. Documentacao nao deve declarar funcionalidades nao implementadas como concluidas.

## Etapa atual
Entrega A concluida: fundacao visual, layout responsivo, navegacao, pagina inicial e dashboard.
Sincronizacao 001: visao do negocio, capacidades, onze contextos candidatos, arquitetura alvo, fundacao da Solution, padronizacao em portugues e introducao ao dominio Clientes.
Aula 32: criterios de aceitação em etapa aguardando aprovação explícita das regras de negócio. Não apresentar 38 testes como verificação independente.

## Sincronizacao permanente
- Inspecionar o site existente e identificar a etapa atual do projeto bancario.
- Consultar o pacote de sincronizacao disponivel antes de alterar o site.
- Preservar aulas anteriores e acrescentar somente conhecimento confirmado.
- Atualizar documentacao, diagramas, Explorador da Solution, exemplos, fluxos, depuracao, exercicios, prompts, diario e roadmap.
- Nao inventar arquivos, classes, testes, commits, datas ou resultados de compilacao.
- Distinguir implementado, em discussao e planejado.
- Atualizar a nomenclatura oficial em portugues sem acentos em identificadores tecnicos.
- Nao avancar para etapas nao autorizadas.
- Sempre reproduzir integralmente novas aulas recebidas, preservando titulos, explicacoes, exemplos, imagens, diagramas, simuladores e sua ordem original.
- Nao substituir recursos visuais elaborados por listas tecnicas ou galerias desconexas.
- Utilizar blocos educacionais ordenados e dados tipados sem criar um CMS complexo.
- Preservar a posicao relativa de imagens e diagramas dentro de cada aula.

## Procedimento de validacao
Executar, nesta ordem:
1. `npm run build`
2. `npm run lint`
3. `npm run test`

## Restricoes
- Nao implementar autenticacao real.
- Nao implementar banco de dados ou backend.
- Nao criar dados simulados como metricas reais.
- Persistir apenas preferencias e progresso local minimo.
- Manter responsividade e acessibilidade basica.
