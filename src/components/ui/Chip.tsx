import type { ReactNode } from 'react'

interface ChipProps {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}

export function Chip({ children, active, onClick, className = '' }: ChipProps) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-pressed={onClick ? Boolean(active) : undefined}
      className={`editorial-chip inline-flex h-8 items-center rounded-full px-3 text-sm font-medium transition-colors ${
        active
          ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
          : 'bg-[var(--color-bg-muted)] text-[var(--color-text)] hover:bg-[var(--color-border)]'
      } ${onClick ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]' : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}
