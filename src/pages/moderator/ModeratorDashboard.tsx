import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { moderationApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function ModeratorDashboard() {
  const { t } = useLocale()
  const [stats, setStats] = useState({ pending_vacancies: 0, pending_hackathons: 0, pending_freelance: 0, open_complaints: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    moderationApi.getStats().then(({ data }) => setStats(data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoading />

  const cards = [
    { label: t('moderator.pendingVacancies'), value: stats.pending_vacancies, to: '/moderator/queue', color: 'text-amber-600' },
    { label: t('moderator.pendingHackathons'), value: stats.pending_hackathons, to: '/moderator/queue?type=hackathons', color: 'text-violet-600' },
    { label: t('moderator.pendingFreelance'), value: stats.pending_freelance, to: '/moderator/queue?type=freelance', color: 'text-blue-600' },
    { label: t('moderator.openComplaints'), value: stats.open_complaints, to: '/moderator/complaints', color: 'text-rose-600' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('moderator.title')}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.to}>
            <CardHeader><CardTitle>{c.label}</CardTitle></CardHeader>
            <p className={`text-3xl font-bold ${c.color}`}>{c.value}</p>
            <Link to={c.to} className="mt-4 inline-block">
              <Button variant="outline" size="sm">{t('moderator.reviewQueue')}</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
