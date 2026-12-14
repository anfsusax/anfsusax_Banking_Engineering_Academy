export const regrasBancarias = [
  { id: 'BR-011', titulo: 'Idade mínima', descricao: 'Definir a idade mínima para abertura de conta.', estado: 'Provisória' },
  { id: 'BR-012', titulo: 'Quantidade de contas', descricao: 'Definir quantas contas uma pessoa pode possuir.', estado: 'Provisória' },
  { id: 'BR-013', titulo: 'Tipos de conta', descricao: 'Definir quais tipos de conta serão disponibilizados.', estado: 'Provisória' },
  { id: 'BR-014', titulo: 'Identificação bancária', descricao: 'Definir agência, número e identificação única da conta.', estado: 'Provisória' },
  { id: 'BR-015', titulo: 'Cadastro mínimo', descricao: 'Definir os dados mínimos necessários no cadastro.', estado: 'Provisória' },
  { id: 'BR-016', titulo: 'Elegibilidade', descricao: 'Definir as condições para um titular ser elegível.', estado: 'Provisória' },
  { id: 'BR-017', titulo: 'Titularidade', descricao: 'Definir quem pode ser titular e quais vínculos são permitidos.', estado: 'Provisória' },
]

export const criteriosAbertura = [
  { id: 'CA-001', criterio: 'A abertura deve cadastrar o titular elegível.', evidência: 'Não evidenciada' },
  { id: 'CA-002', criterio: 'O cadastro elegível deve seguir os dados mínimos definidos.', evidência: 'Não evidenciada' },
  { id: 'CA-003', criterio: 'A abertura deve rejeitar titular inexistente ou inelegível.', evidência: 'Não evidenciada' },
  { id: 'CA-004', criterio: 'A idade mínima deve ser aplicada antes da abertura.', evidência: 'Não evidenciada' },
  { id: 'CA-005', criterio: 'CPF inválido ou obrigatório ausente deve bloquear o cadastro.', evidência: 'Não evidenciada' },
  { id: 'CA-006', criterio: 'Um cadastro duplicado não deve gerar uma nova abertura indevida.', evidência: 'Não evidenciada' },
  { id: 'CA-007', criterio: 'Uma conta nova deve iniciar com situação válida.', evidência: 'Não evidenciada' },
  { id: 'CA-008', criterio: 'Uma conta nova deve iniciar com saldo zero.', evidência: 'Não evidenciada' },
  { id: 'CA-009', criterio: 'Conta bancária deve receber identificação única.', evidência: 'Não evidenciada' },
  { id: 'CA-010', criterio: 'Uma conta aberta deve poder ser consultada.', evidência: 'Não evidenciada' },
  { id: 'CA-011', criterio: 'Uma recusa não deve persistir conta ou cadastro indevido.', evidência: 'Não evidenciada' },
]
