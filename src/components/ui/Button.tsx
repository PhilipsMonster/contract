import { type ButtonHTMLAttributes, type ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const variantClasses = {
  primary:
    'bg-accent hover:bg-accent-hover text-bg-base font-semibold shadow-[0_0_16px_rgba(0,201,104,0.25)] hover:shadow-[0_0_24px_rgba(0,201,104,0.4)] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none',
  secondary:
    'bg-bg-elevated hover:bg-bg-hover border border-border hover:border-border-bright text-text-primary disabled:opacity-40 disabled:cursor-not-allowed',
  ghost:
    'hover:bg-bg-hover text-text-secondary hover:text-text-primary disabled:opacity-40 disabled:cursor-not-allowed',
  danger:
    'bg-danger/10 hover:bg-danger/20 border border-danger/30 text-danger disabled:opacity-40 disabled:cursor-not-allowed',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-2.5 text-sm',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
