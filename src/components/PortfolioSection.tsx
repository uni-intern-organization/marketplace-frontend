import { useEffect, useState } from 'react'
import { portfolioApi } from '../api'
import type { PortfolioResponse } from '../types/hackathon'
import { useLocale } from '../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from './ui/Card'

export function PortfolioSection({ studentId }: { studentId: string }) {
  const { t } = useLocale()
  const [data, setData] = useState<PortfolioResponse | null>(null)

  useEffect(() => {
    if (!studentId) return
    portfolioApi
      .get(studentId)
      .then(({ data: p }) => setData(p))
      .catch(() => setData(null))
  }, [studentId])

  if (!data) return null

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>{t('portfolio.title')}</CardTitle>
      </CardHeader>
      <div className="space-y-4 text-sm">
        <div>
          <h4 className="font-semibold">{t('portfolio.internships')}</h4>
          {data.internships?.length ? (
            <ul className="mt-1 list-disc pl-5">
              {data.internships.map((i) => (
                <li key={i.application_id}>{i.status}</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">—</p>
          )}
        </div>
        <div>
          <h4 className="font-semibold">{t('portfolio.freelance')}</h4>
          {data.freelance?.length ? (
            <ul className="mt-1 list-disc pl-5">
              {data.freelance.map((f) => (
                <li key={f.task_id}>{f.category} · {f.budget_kzt} ₸</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">—</p>
          )}
        </div>
        <div>
          <h4 className="font-semibold">{t('portfolio.achievements')}</h4>
          {data.achievements?.length ? (
            <ul className="mt-1 list-disc pl-5">
              {data.achievements.map((a) => (
                <li key={a.hackathon_id}>{a.theme} — {a.place} место</li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">—</p>
          )}
        </div>
      </div>
    </Card>
  )
}
