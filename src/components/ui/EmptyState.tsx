import { Empty } from 'antd'

interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50/50 py-8">
      <Empty
        description={
          <div>
            <p className="text-base font-medium text-gray-700">{title}</p>
            {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
          </div>
        }
      >
        {action}
      </Empty>
    </div>
  )
}
