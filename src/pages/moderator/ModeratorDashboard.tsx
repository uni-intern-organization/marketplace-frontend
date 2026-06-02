import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { moderationApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function ModeratorDashboard() {
  const { t } = useLocale()
  const [vacancyCount, setVacancyCount] = useState(0)
  const [hackathonCount, setHackathonCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([moderationApi.getVacancyQueue(), moderationApi.getHackathonQueue()])
      .then(([v, h]) => {
        setVacancyCount(v.data.items.length)
        setHackathonCount(h.data.items.length)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="moderator">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('moderator.title')}</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>{t('moderator.pendingVacancies')}</CardTitle></CardHeader>
            <p className="text-3xl font-bold text-amber-600">{vacancyCount}</p>
            <Link to="/moderator/queue" className="mt-4 inline-block">
              <Button variant="outline" size="sm">{t('moderator.reviewQueue')}</Button>
            </Link>
          </Card>
          <Card>
            <CardHeader><CardTitle>{t('moderator.pendingHackathons')}</CardTitle></CardHeader>
            <p className="text-3xl font-bold text-violet-600">{hackathonCount}</p>
            <Link to="/moderator/queue?type=hackathons" className="mt-4 inline-block">
              <Button variant="outline" size="sm">{t('moderator.reviewQueue')}</Button>
            </Link>
          </Card>
        </div>
      </div>
    </RoleLayout>
  )
}
