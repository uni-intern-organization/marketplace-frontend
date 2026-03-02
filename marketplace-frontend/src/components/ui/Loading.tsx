export function LoadingSpinner({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-block size-8 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600 ${className}`}
      aria-hidden
    />
  )
}

export function PageLoading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <LoadingSpinner className="size-10" />
    </div>
  )
}
