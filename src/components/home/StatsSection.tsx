const stats = [
  ['12 000+', 'возможностей'],
  ['4 500+', 'студентов'],
  ['350+', 'компаний'],
]

export function StatsSection() {
  return (
    <div className="mission-stats">
      {stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
    </div>
  )
}
