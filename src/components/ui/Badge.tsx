import type { TemplateCategory } from '../../types'

interface BadgeProps {
  category: TemplateCategory
}

const CATEGORY_STYLES: Record<TemplateCategory, string> = {
  Serviços:    'bg-blue-500/10   text-blue-300   border-blue-500/25',
  Locação:     'bg-accent/10     text-accent-light border-accent/25',
  Parceria:    'bg-gold/10       text-gold-light  border-gold/25',
  Consultoria: 'bg-violet-500/10 text-violet-300  border-violet-500/25',
  Outros:      'bg-text-muted/10 text-text-secondary border-text-muted/25',
}

export function Badge({ category }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium border ${CATEGORY_STYLES[category]}`}
    >
      {category}
    </span>
  )
}
