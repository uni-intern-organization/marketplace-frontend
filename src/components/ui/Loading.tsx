export function LoadingSpinner({ className = '' }: { className?: string }) {
  return <span className={`editorial-spinner ${className}`} role="status" aria-label="Загрузка" />
}

export function PageLoading() {
  return (
    <div className="editorial-page-loading" role="status" aria-label="Загрузка">
      <LoadingSpinner />
      <span>Загрузка</span>
    </div>
  )
}
