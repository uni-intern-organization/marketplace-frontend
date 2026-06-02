import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../../contexts/LocaleContext'

const STATS = [
  { value: 12000, suffix: '+', label: 'home.statVacancies' },
  { value: 350, suffix: '+', label: 'home.candidates' },
  { value: 4500, suffix: '+', label: 'home.statFreelance' },
  { value: 120, suffix: '+', label: 'home.statHackathons' },
]

function useCounter(target: number, active: boolean) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let frame = 0
    const total = 40
    const id = window.setInterval(() => {
      frame++
      setN(Math.round((target * frame) / total))
      if (frame >= total) window.clearInterval(id)
    }, 30)
    return () => window.clearInterval(id)
  }, [target, active])
  return n
}

export function StatsSection() {
  const { t } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="grid grid-cols-2 gap-6 rounded-[var(--radius-md)] bg-white p-8 md:grid-cols-4">
      {STATS.map((s) => (
        <StatItem key={s.label} {...s} active={visible} t={t} />
      ))}
    </div>
  )
}

function StatItem({ value, suffix, label, active, t }: { value: number; suffix: string; label: string; active: boolean; t: (k: string) => string }) {
  const n = useCounter(value, active)
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-[var(--color-primary)]">{n.toLocaleString('ru-RU')}{suffix}</p>
      <p className="mt-1 text-sm text-[var(--color-text-muted)]">{t(label)}</p>
    </div>
  )
}
