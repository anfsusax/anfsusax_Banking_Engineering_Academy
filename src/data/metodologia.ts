export const metodologiaEtapas = [
  { numero: '01', titulo: 'Problema de negócio', texto: 'O que o banco precisa resolver?', cor: 'ciano' },
  { numero: '02', titulo: 'Contexto delimitado', texto: 'Quem é responsável por resolver?', cor: 'azul' },
  { numero: '03', titulo: 'Fatia funcional pequena', texto: 'Qual é o mínimo necessário para funcionar?', cor: 'violeta' },
  { numero: '04', titulo: 'Implementação', texto: 'Construir somente o necessário.', cor: 'ambar' },
  { numero: '05', titulo: 'Resultado verificável', texto: 'Executar, testar e comprovar.', cor: 'verde' },
  { numero: '06', titulo: 'Conhecimento adquirido', texto: 'Mapear, depurar e atualizar o site.', cor: 'ciano' },
]

export const roadmapProblemas = [
  { id: '001', problema: 'Preciso de uma conta.', resultado: 'Abrir e consultar uma conta bancária.', contextos: 'Clientes, Contas', estado: 'Planejado' },
  { id: '002', problema: 'Preciso colocar dinheiro.', resultado: 'Registrar um depósito verificável.', contextos: 'Contas, Contabilidade', estado: 'Planejado' },
  { id: '003', problema: 'Preciso retirar dinheiro.', resultado: 'Registrar um saque válido.', contextos: 'Contas, Contabilidade', estado: 'Planejado' },
  { id: '004', problema: 'Preciso acompanhar meu dinheiro.', resultado: 'Consultar saldo e extrato.', contextos: 'Contas, Contabilidade', estado: 'Planejado' },
  { id: '005', problema: 'Preciso acessar minha conta.', resultado: 'Autenticar uma identidade.', contextos: 'Identidade, Contas', estado: 'Planejado' },
  { id: '006', problema: 'Preciso transferir dinheiro.', resultado: 'Transferir recursos entre contas.', contextos: 'Contas, Pagamentos', estado: 'Planejado' },
  { id: '007', problema: 'Preciso pagar uma obrigação.', resultado: 'Processar uma obrigação financeira.', contextos: 'Pagamentos, Contabilidade', estado: 'Planejado' },
  { id: '008', problema: 'Preciso utilizar Pix.', resultado: 'Executar uma operação Pix.', contextos: 'Pix, Contabilidade', estado: 'Planejado' },
  { id: '009', problema: 'Preciso comprar com cartão.', resultado: 'Autorizar uma compra por cartão.', contextos: 'Cartões, Antifraude', estado: 'Planejado' },
  { id: '010', problema: 'Preciso receber informações.', resultado: 'Enviar uma notificação ao cliente.', contextos: 'Notificações', estado: 'Planejado' },
]

export const tecnologiasAprendizagem = [
  ['DDD estratégico', 'Delimitar responsabilidades'],
  ['Entidades', 'Representar clientes e contas'],
  ['Objetos de valor', 'Proteger valores e regras'],
  ['Agregados', 'Garantir consistência'],
  ['Clean Architecture', 'Separar responsabilidades'],
  ['Repositórios', 'Persistir informações'],
  ['APIs REST', 'Disponibilizar funcionalidades'],
  ['Eventos de domínio', 'Representar acontecimentos'],
  ['RabbitMQ', 'Comunicação assíncrona'],
  ['Outbox', 'Publicação confiável'],
  ['Idempotência', 'Tratar operações repetidas'],
  ['Saga', 'Coordenar operações distribuídas'],
]
