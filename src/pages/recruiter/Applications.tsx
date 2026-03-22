import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { applicationsApi, profileApi } from '../../api'
import type { Application } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDateTime } from '../../utils/helpers'

export function RecruiterApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [usersById, setUsersById] = useState<Record<string, { id: string; email: string; role: string }>>({})
  const navigate = useNavigate()
  const { t } = useLocale()

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await applicationsApi.list()
      setList(data)
      const uniqueStudentIds = Array.from(new Set(data.map(app => app.student_id))).filter(Boolean)
      if (uniqueStudentIds.length === 0) {
        setUsersById({})
        return
      }
      const entries = await Promise.all(
        uniqueStudentIds.map(async (id) => {
          try {
            const { data: user } = await profileApi.getUser(id)
            return [id, user] as const
          } catch {
            return null
          }
        })
      )
      const next: Record<string, { id: string; email: string; role: string }> = {}
      for (const entry of entries) {
        if (entry) {
          const [id, user] = entry
          next[id] = user
        }
      }
      setUsersById(next)
    } catch {
      setList([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const updateStatus = async (id: string, status: 'viewed' | 'accepted' | 'rejected') => {
    try {
      await applicationsApi.updateStatus(id, status)
      toast.success('Статус обновлён')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
    }
  }

  if (loading) return <PageLoading />

  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">{t('applications.title')}</h1>
      <div className="space-y-4">
        {list.length === 0 ? (
          <EmptyState title={t('applications.noApplications')} description={t('dashboard.myApplicationsDesc')} />
        ) : (
          list.map(app => (
            <Card key={app.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <p className="text-sm font-medium text-slate-700">
                    {t('applications.candidateLabel')}:{' '}
                    {app.student_email ?? usersById[app.student_id]?.email ?? t('applications.candidateNoContact')}
                  </p>
                  {app.vacancy_title && (
                    <p className="mt-1 text-sm text-slate-500">
                      {t('applications.vacancy')}: {app.vacancy_title}
                    </p>
                  )}
                  {app.cover_letter && (
                    <p className="mt-2 text-slate-600">{app.cover_letter}</p>
                  )}
                  <p className="mt-1 text-xs text-slate-400">{formatDateTime(app.created_at)}</p>
                  <Badge
                    variant={
                      app.status === 'accepted' ? 'success' :
                      app.status === 'rejected' ? 'danger' :
                      app.status === 'viewed' ? 'info' : 'warning'
                    }
                    className="mt-2"
                  >
                    {app.status === 'pending' && t('applications.statusNew')}
                    {app.status === 'viewed' && t('applications.statusViewed')}
                    {app.status === 'accepted' && t('applications.statusAccepted')}
                    {app.status === 'rejected' && t('applications.statusRejected')}
                  </Badge>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/recruiter/candidates/${app.student_id}`)}
                  >
                    {t('applications.studentProfileBtn')}
                  </Button>
                  {app.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => updateStatus(app.id, 'viewed')}>
                        {t('applications.statusViewed')}
                      </Button>
                      <Button size="sm" onClick={() => updateStatus(app.id, 'accepted')}>
                        {t('applications.acceptBtn')}
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => updateStatus(app.id, 'rejected')}>
                        {t('applications.rejectBtn')}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
