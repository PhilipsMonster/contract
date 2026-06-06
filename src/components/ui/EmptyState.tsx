import type { LucideIcon } from 'lucide-react'
import { type ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-5">
        {/* Outer ring */}
        <div className="w-20 h-20 rounded-2xl bg-bg-elevated border border-border flex items-center justify-center">
          <Icon size={28} className="text-text-muted" strokeWidth={1.5} />
        </div>
        {/* Accent corner */}
        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded bg-accent/20 border border-accent/30" />
      </div>
      <h3 className="font-display text-lg font-semibold text-text-primary mb-1">{title}</h3>
      <p className="text-text-secondary text-sm max-w-xs leading-relaxed">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
