import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, Construction } from 'lucide-react'

export function InformationPage() {
  const location = useLocation()
  const showArchitectureImage = ['/arquitetura', '/microsservicos', '/context-map'].includes(location.pathname)
  const title = location.pathname
    .replaceAll('/', ' ')
    .trim()
    .replace(/(^|\s)\S/g, (character) => character.toUpperCase()) || 'Conteúdo'

  return (
    <div className="page">
      <section className="panel" style={{ maxWidth: 760, margin: '48px auto', textAlign: 'center', padding: '48px 28px' }}>
        {showArchitectureImage && (
          <img
            src="/images/architecture/microservicos-anf-susax.png"
            alt="Microsserviços do ANF SUSAX ao entardecer"
            style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 10, marginBottom: 20 }}
          />
        )}
        <div className="feature-icon" style={{ margin: '0 auto' }}><Construction size={18} /></div>
        <div className="eyebrow" style={{ justifyContent: 'center', marginTop: 16 }}>Entregas em evolução</div>
        <h1 style={{ fontSize: 36, margin: '12px 0' }}>{title}</h1>
        <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: 560, margin: '0 auto' }}>
          Esta página pertence a uma entrega futura. O menu e os atalhos já estão preparados para crescer sem quebrar a navegação.
        </p>
        <Link className="button primary" to="/" style={{ marginTop: 24 }}>
          <ArrowLeft size={16} /> Voltar à apresentação
        </Link>
      </section>
    </div>
  )
}
