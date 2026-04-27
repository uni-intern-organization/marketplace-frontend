interface MatchScoreProps {
  score: number
  max?: number
  showLabel?: boolean
}

export function MatchScore({ score, max = 40, showLabel = true }: MatchScoreProps) {
  const percent = Math.min(100, Math.round((score / max) * 100))
  const variant =
    percent >= 80 ? 'text-emerald-600' : percent >= 50 ? 'text-amber-600' : 'text-slate-500'

  return (
    <div className="inline-flex items-center gap-2">
      <span className={`text-lg font-bold ${variant}`}>{percent}%</span>
      {showLabel && <span className="text-sm text-slate-500">совпадение</span>}
    </div>
  )
}
