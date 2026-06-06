import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  trend?: string
  accent?: 'green' | 'gold' | 'default'
}

const accentMap = {
  green: {
    icon: 'text-accent',
    value: 'text-accent',
    bar: 'bg-accent',
  },
  gold: {
    icon: 'text-gold-light',
    value: 'text-gold-light',
    bar: 'bg-gold',
  },
  default: {
    icon: 'text-text-secondary',
    value: 'text-text-primary',
    bar: 'bg-border-bright',
  },
}

export function StatCard({ label, value, icon: Icon, trend, accent = 'default' }: StatCardProps) {
  const colors = accentMap[accent]

  return (
    <div className="card group hover:border-border-bright transition-all duration-200">
      {/* Top accent bar */}
      <div className={`absolute top-0 left-6 right-6 h-px ${colors.bar} opacity-60 group-hover:opacity-100 transition-opacity duration-200`} />

      <div className="flex items-start justify-between mb-5">
        <div className={`p-2.5 bg-bg-elevated rounded-lg ${colors.icon}`}>
          <Icon size={17} strokeWidth={1.75} />
        </div>
        <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider">{label}</span>
      </div>

      <div className={`font-display text-4xl font-bold ${colors.value} leading-none mb-2`}>
        {value}
      </div>
      {trend && (
        <div className="text-xs text-text-muted font-mono">{trend}</div>
      )}
    </div>
  )
}
