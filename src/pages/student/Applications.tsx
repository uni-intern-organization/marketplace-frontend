import { useEffect, useState } from 'react'
import { applicationsApi } from '../../api'
import type { Application } from '../../types'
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
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Мои заявки</h1>
      <div className="mt-6 space-y-4">
        {list.length === 0 ? (
          <EmptyState title="Заявок пока нет" description="Откликайтесь на вакансии в разделе «Вакансии» или «Рекомендации»" />
        ) : (
          list.map(app => (
            <Card key={app.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm text-slate-500">Рекрутер ID: {app.recruiter_id}</p>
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
