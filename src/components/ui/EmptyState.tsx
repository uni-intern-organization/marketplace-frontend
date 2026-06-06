import { ArrowRight, SearchX } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="editorial-empty-state">
      <div className="editorial-empty-icon"><SearchX size={24} /></div>
      <div>
        <p className="editorial-empty-title">{title}</p>
        {description && <p className="editorial-empty-description">{description}</p>}
      </div>
      {action && <div className="editorial-empty-action">{action}<ArrowRight size={16} /></div>}
    </div>
  )
}
