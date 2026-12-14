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
          <svg className="bank-diagram" viewBox="0 0 560 420" role="img" aria-label="Ilustração de arquitetura bancária com núcleo financeiro e serviços integrados">
            <defs>
              <linearGradient id="bank" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="12" /></filter>
            </defs>
            <ellipse cx="280" cy="210" rx="200" ry="145" fill="#2563EB" opacity=".05" filter="url(#glow)" />
            <g fill="none" stroke="#94A3B8" strokeOpacity=".25">
              <path d="M280 210H95M280 210H465M280 210V74M280 210V346" />
              <circle cx="280" cy="210" r="136" />
            </g>
            <g>
              <rect x="194" y="128" width="172" height="164" rx="18" fill="#102A46" stroke="#2563EB" strokeWidth="2" />
              <rect x="214" y="148" width="132" height="124" rx="12" fill="#0B2039" stroke="#22D3EE" strokeOpacity=".5" />
              <path d="M280 169l38 22v44l-38 22-38-22v-44z" fill="url(#bank)" opacity=".9" />
              <path d="M280 169v44l38 22M280 213l-38 22" fill="none" stroke="#F8FAFC" strokeOpacity=".9" />
            </g>
            {[
              { x: 55, y: 118, w: 118, h: 82, label: 'CUSTOMERS', c: '#22D3EE' },
              { x: 387, y: 118, w: 118, h: 82, label: 'PAYMENTS', c: '#8B5CF6' },
              { x: 55, y: 250, w: 118, h: 82, label: 'ACCOUNTS', c: '#10B981' },
              { x: 387, y: 250, w: 118, h: 82, label: 'FRAUD', c: '#F59E0B' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="12" fill="#102A46" stroke={node.c} strokeOpacity=".62" />
                <circle cx={node.x + 18} cy={node.y + 20} r="5" fill={node.c} />
                <text x={node.x + 30} y={node.y + 24} fill="#F8FAFC" fontSize="10" fontWeight="700">{node.label}</text>
                <rect x={node.x + 16} y={node.y + 42} width={node.w - 32} height="5" rx="2.5" fill="#94A3B8" opacity=".22" />
                <rect x={node.x + 16} y={node.y + 54} width={(node.w - 32) * .68} height="5" rx="2.5" fill="#94A3B8" opacity=".14" />
              </g>
            ))}
          </svg>
          <div className="status-pill"><span className="status-dot" /> Sistema em evolução controlada</div>
        </motion.div>
      </section>

      <section className="metrics" aria-label="Indicadores da plataforma">
        {[
          ['11', 'microsserviços candidatos'],
          ['4', 'grupos de responsabilidades'],
          ['16', 'módulos planejados'],
          ['8', 'laboratórios planejados'],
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
