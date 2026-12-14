import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, BrainCircuit, Boxes, Landmark, Network, ShieldCheck, Workflow } from 'lucide-react'

const learningAreas = [
  { title: 'Engenharia do negócio', description: 'Entenda produtos, departamentos, capacidades e responsabilidades.', icon: Landmark },
  { title: 'Domain-Driven Design', description: 'Descubra subdomínios, contextos, modelos e invariantes.', icon: BrainCircuit },
  { title: 'Arquitetura de software', description: 'Transforme fronteiras de negócio em decisões arquiteturais.', icon: Workflow },
  { title: 'Microsserviços', description: 'Construa serviços com contratos claros e responsabilidades explícitas.', icon: Boxes },
  { title: 'Sistemas distribuídos', description: 'Estude eventos, consistência eventual e comunicação confiável.', icon: Network },
  { title: 'IA aplicada', description: 'Use agentes para analisar, implementar, testar e documentar.', icon: ShieldCheck },
]

export function HomePage() {
  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="eyebrow"><span className="status-dot" /> Plataforma educacional</div>
          <h1 id="hero-title">Aprenda engenharia construindo um <span>banco digital.</span></h1>
          <p className="hero-copy">
            Da descoberta do negócio à construção de microsserviços confiáveis, acompanhe a evolução do ANF SUSAX Bank por uma jornada prática de arquitetura, domínio e sistemas distribuídos.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/dashboard">Iniciar jornada <ArrowRight size={16} /></Link>
            <Link className="button secondary" to="/arquitetura">Explorar arquitetura</Link>
            <Link className="button secondary" to="/microsservicos">Conhecer microsserviços</Link>
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.08 }}>
          <div className="hero-image-frame">
            <img
              className="hero-image"
              src="/images/banking/sede-anf-susax.png"
              alt="Sede do ANF SUSAX ao anoitecer"
            />
          </div>
          <div className="status-pill"><span className="status-dot" /> Sistema em evolução controlada</div>
        </motion.div>
      </section>

      <section className="metrics" aria-label="Indicadores da plataforma">
        {[
          ['11', 'microsserviços candidatos'],
          ['4', 'grupos de responsabilidades'],
          ['001', 'etapa atual informada'],
          ['002', 'próxima etapa planejada'],
          ['0%', 'progresso individual'],
        ].map(([value, label]) => (
          <article className="metric" key={label}>
            <div style={{ color: '#60a5fa', fontSize: 11, fontWeight: 800 }}>ATUAL</div>
            <div className="metric-value">{value}</div>
            <div className="metric-label">{label}</div>
          </article>
        ))}
      </section>

      <section>
        <div className="section-head">
          <div>
            <div className="eyebrow">Como aprender</div>
            <h2>Do problema à implementação</h2>
          </div>
          <p>Começamos pelo funcionamento real do banco. A tecnologia aparece depois que a fronteira de negócio, a responsabilidade e a regra ficam claras.</p>
        </div>
        <div className="card-grid">
          {learningAreas.map((area) => {
            const Icon = area.icon
            return (
              <article className="feature-card" key={area.title}>
                <div className="feature-icon"><Icon size={18} /></div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section style={{ marginTop: 54 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Evolução do banco</div>
            <h2>Uma plataforma construída em etapas</h2>
          </div>
        </div>
        <div className="timeline">
          {[
            ['ETAPA 01', 'Descoberta', 'Negócio, departamentos e capacidades.'],
            ['ETAPA 02', 'Domínio', 'Subdomínios, contextos e invariantes.'],
            ['ETAPA 03', 'Primeira jornada', 'Clientes, identidade e contas.'],
            ['ETAPA 04', 'Distribuição', 'Eventos, filas e consistência eventual.'],
          ].map(([step, title, text], index) => (
            <article className={`timeline-item ${index === 0 ? 'active' : ''}`} key={title}>
              <div className="step">{step}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
