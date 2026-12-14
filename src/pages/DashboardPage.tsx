import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Boxes, FlaskConical, Map } from 'lucide-react'
import { readStorage } from '../lib/storage'

export function DashboardPage() {
  const completedLabs = readStorage<string[]>('completedLabs', [])
  const progress = readStorage<number>('progress', 0)

  return (
    <div className="page">
      <div className="section-head" style={{ marginBottom: 24 }}>
        <div>
          <div className="eyebrow">Área do aluno</div>
          <h1 style={{ margin: '8px 0 0', fontSize: 'clamp(32px,4vw,48px)' }}>Bom dia, engenheiro.</h1>
        </div>
      </div>

      <div className="dashboard-grid">
        <aside className="panel progress-sectors">
          <h2>Indicadores separados</h2>
          {[
            ['Desenvolvimento bancário', 'Etapa 001 informada'],
            ['Documentação educacional', 'Fundação sincronizada'],
            ['Progresso individual', `${progress}%`],
          ].map(([titulo, valor]) => (
            <div className="sector-progress" key={titulo}>
              <span>{titulo}</span>
              <strong>{valor}</strong>
            </div>
          ))}
        </aside>
        <aside className="panel dashboard-profile">
          <img
            src="/images/services/executivo-anf-susax.png"
            alt="Executivo diante da sede do ANF SUSAX"
          />
          <div className="profile-caption">
            <span>Mentor da jornada</span>
            <strong>Engenharia bancária na prática</strong>
          </div>
        </aside>

        <section className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: 12 }}>
            <span>Progresso geral</span><strong style={{ color: 'var(--text)' }}>{progress}%</strong>
          </div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            Nenhuma etapa concluída ainda. Comece pela descoberta do negócio bancário.
          </p>
          <Link className="button primary" to="/mundo-bancario" style={{ marginTop: 18 }}>
            Continuar estudando <ArrowRight size={16} />
          </Link>
        </section>

        <section className="panel">
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>Laboratórios realizados</div>
          <div className="metric-value">{completedLabs.length}</div>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Resultado salvo neste navegador.</p>
        </section>
      </div>

      <section style={{ marginTop: 12 }}>
        <div className="panel">
          <h2 style={{ margin: '0 0 4px', fontSize: 18 }}>Próximos conteúdos</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Trilha disponível nesta fase da plataforma.</p>
          <div className="quick-links">
            <Link className="quick-link" to="/mundo-bancario"><span><BookOpen size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />O mundo bancário</span><ArrowRight size={15} /></Link>
            <Link className="quick-link" to="/capability-map"><span><Map size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Business Capability Map</span><ArrowRight size={15} /></Link>
            <Link className="quick-link" to="/laboratorios"><span><FlaskConical size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Laboratórios</span><ArrowRight size={15} /></Link>
            <Link className="quick-link" to="/microsservicos"><span><Boxes size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Catálogo de microsserviços</span><ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
