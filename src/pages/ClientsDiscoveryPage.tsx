import { UserRound, Building2, BadgeCheck, WalletCards, Calculator } from 'lucide-react'

export function ClientsDiscoveryPage() {
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Etapa 002 · Descoberta em discussão</div>
        <h1>Descoberta do domínio Clientes</h1>
        <p>Uma pessoa chega ao banco querendo abrir uma conta. Antes da conta, precisamos compreender quem é essa pessoa e sua situação cadastral.</p>
      </header>

      <section className="concept-grid">
        {[
          { icon: UserRound, title: 'Pessoa', text: 'Entidade humana identificada por dados civis.' },
          { icon: Building2, title: 'Cliente', text: 'Pessoa ou organização com relacionamento cadastral com o banco.' },
          { icon: BadgeCheck, title: 'Usuário', text: 'Quem usa uma identidade digital para acessar o sistema.' },
          { icon: WalletCards, title: 'Titular', text: 'Pessoa jurídica ou física responsável por uma conta.' },
          { icon: Calculator, title: 'Conta contábil', text: 'Registro contábil utilizado pela Contabilidade; não é uma conta bancária de disponibilidade.' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <article className="lesson-card" key={item.title}>
              <div className="feature-icon"><Icon size={18} /></div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          )
        })}
      </section>

      <section className="lesson-section">
        <div className="section-head">
          <div><div className="eyebrow">Modelagem candidata</div><h2>Agregado Cliente</h2></div>
          <p>Os nomes abaixo são candidatos ao vocabulário do domínio. Não representam uma implementação confirmada.</p>
        </div>
        <div className="aggregate-diagram">
          <article className="aggregate-root">
            <strong>Cliente</strong>
            <span>Raiz do agregado em discussão</span>
          </article>
          <div className="aggregate-members">
            {['ClienteId', 'Cpf', 'NomeCompleto', 'Email', 'Telefone', 'DataNascimento', 'DataCadastro', 'SituacaoCliente', 'ClienteCadastrado'].map((nome) => (
              <span key={nome}>{nome}</span>
            ))}
          </div>
        </div>
      </section>

      <aside className="lesson-note">A modelagem ainda está em discussão. Este site não afirma que as classes, propriedades ou regras foram implementadas no projeto bancário.</aside>
    </div>
  )
}
