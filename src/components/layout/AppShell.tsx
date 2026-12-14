import { useEffect, useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navigationGroups } from '../../data/navigation'
import { readStorage, writeStorage } from '../../lib/storage'

type Theme = 'dark' | 'light'

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => readStorage<Theme>('theme', 'dark'))
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStorage('theme', theme)
  }, [theme])

  return (
    <div className="app-shell">
      {mobileOpen && (
        <button
          className="mobile-overlay"
          aria-label="Fechar navegação"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Navegação principal">
        <div className="sidebar-head">
          <div className="brand-mark">A</div>
          <div className="brand-copy">
            <strong>ANF SUSAX</strong>
            <span>Banking Academy</span>
          </div>
          <button className="icon-button" style={{ marginLeft: 'auto', display: 'none' }} aria-label="Fechar menu" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <nav className="nav-scroll">
          {navigationGroups.map((group) => (
            <div className="nav-section" key={group.title}>
              <div className="nav-section-title">{group.title}</div>
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    <span className="nav-label">{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button
            className="icon-button"
            style={{ marginLeft: 'auto' }}
            aria-label={collapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </aside>

      <div className={`main-shell ${collapsed ? 'expanded' : ''}`}>
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Abrir navegação" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
            <Menu size={19} />
          </button>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>Academy / {location.pathname === '/' ? 'Apresentação' : location.pathname.slice(1)}</div>
          <div className="topbar-actions">
            <button
              className="icon-button"
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
