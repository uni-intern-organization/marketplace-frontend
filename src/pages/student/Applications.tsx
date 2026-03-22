import { useEffect, useState } from 'react'
import { applicationsApi } from '../../api'
import type { Application } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDateTime } from '../../utils/helpers'

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'warning',
  viewed: 'info',
  accepted: 'success',
  rejected: 'danger',
}

export function StudentApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const { t } = useLocale()

  useEffect(() => {
    let cancelled = false
    applicationsApi
      .list()
      .then(({ data }) => { if (!cancelled) setList(data) })
      .catch(() => { if (!cancelled) setList([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  if (loading) return <PageLoading />

  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">{t('applications.myApplications')}</h1>
      <div className="space-y-4">
        {list.length === 0 ? (
          <EmptyState
            title={t('applications.noApplications')}
            description={t('dashboard.myApplicationsDesc')}
          />
        ) : (
          list.map(app => (
            <Card key={app.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  {app.vacancy_title && (
                    <p className="text-sm font-medium text-slate-700">
                      {t('applications.vacancy')}: {app.vacancy_title}
                    </p>
                  )}
                  {app.recruiter_company_name && (
                    <p className="mt-1 text-sm text-slate-500">
                      {t('applications.company')}: {app.recruiter_company_name}
                    </p>
                  )}
                  {app.cover_letter && (
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{app.cover_letter}</p>
                  )}
                  <p className="mt-1 text-xs text-slate-400">{formatDateTime(app.created_at)}</p>
                </div>
                <Badge variant={statusVariant[app.status] ?? 'default'}>
                  {app.status === 'pending' && 'Ожидает'}
                  {app.status === 'viewed' && 'Просмотрено'}
                  {app.status === 'accepted' && 'Принято'}
                  {app.status === 'rejected' && 'Отклонено'}
                </Badge>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
