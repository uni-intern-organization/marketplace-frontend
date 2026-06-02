interface SkeletonProps {
  className?: string
  variant?: 'text' | 'rect' | 'circle'
}

export function Skeleton({ className = '', variant = 'rect' }: SkeletonProps) {
  const base = 'animate-pulse bg-[var(--color-bg-muted)]'
  const shape =
    variant === 'circle' ? 'rounded-full' : variant === 'text' ? 'rounded h-4' : 'rounded-[var(--radius-sm)]'
  return <div className={`${base} ${shape} ${className}`} aria-hidden />
}

export function PageSkeleton() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-8 w-1/3" variant="text" />
      <Skeleton className="h-4 w-2/3" variant="text" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    </div>
  )
}
