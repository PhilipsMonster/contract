import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Files,
  WandSparkles,
  Archive,
} from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Visão Geral' },
  { to: '/templates', icon: Files, label: 'Modelos' },
  { to: '/generate', icon: WandSparkles, label: 'Gerar Contrato' },
  { to: '/contracts', icon: Archive, label: 'Contratos Gerados' },
]

export function Sidebar() {
  const templates = useAppStore((s) => s.templates)
  const contracts = useAppStore((s) => s.generatedContracts)

  return (
    <aside className="w-64 shrink-0 h-screen flex flex-col bg-bg-card border-r border-border-subtle relative">
      {/* Vertical accent line */}
      <div className="absolute right-0 top-16 bottom-16 w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

      {/* Logo */}
      <div className="px-6 py-6 border-b border-border-subtle">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold text-text-primary tracking-tight">
            Contrato
          </span>
          <span className="font-display text-xl font-bold text-accent">Gen</span>
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
          <span className="text-xs text-text-muted font-mono">sistema ativo</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <div className="px-3 mb-3">
          <span className="text-[10px] font-mono text-text-muted uppercase tracking-[0.15em]">
            Navegação
          </span>
        </div>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={16} strokeWidth={1.75} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Stats footer */}
      <div className="px-5 py-5 border-t border-border-subtle">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-bg-elevated rounded-lg px-3 py-2.5">
            <div className="text-xs text-text-muted font-mono mb-0.5">modelos</div>
            <div className="text-lg font-display font-semibold text-text-primary">{templates.length}</div>
          </div>
          <div className="bg-bg-elevated rounded-lg px-3 py-2.5">
            <div className="text-xs text-text-muted font-mono mb-0.5">gerados</div>
            <div className="text-lg font-display font-semibold text-accent">{contracts.length}</div>
          </div>
        </div>
        <div className="mt-3 text-[10px] text-text-muted font-mono text-center">
          v0.1.0 · simulação
        </div>
      </div>
    </aside>
  )
}
