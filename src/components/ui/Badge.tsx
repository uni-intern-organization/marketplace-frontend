import type { HTMLAttributes } from 'react'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-slate-200 text-slate-800 font-medium border border-slate-300',
  success: 'bg-emerald-100 text-emerald-700 font-medium border border-emerald-200',
  warning: 'bg-amber-100 text-amber-700 font-medium border border-amber-200',
  danger: 'bg-red-100 text-red-700 font-medium border border-red-200',
  info: 'bg-indigo-100 text-indigo-700 font-medium border border-indigo-200',
}

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-lg px-3 py-1 text-xs font-semibold transition-all duration-200 hover:shadow-sm ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
