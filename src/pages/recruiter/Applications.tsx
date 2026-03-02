import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { applicationsApi } from '../../api'
import type { Application } from '../../types'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDateTime } from '../../utils/helpers'

export function RecruiterApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    applicationsApi.list().then(({ data }) => setList(data)).catch(() => setList([])).finally(() => setLoading(false))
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
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Заявки</h1>
      <div className="mt-6 space-y-4">
        {list.length === 0 ? (
          <EmptyState title="Заявок пока нет" description="Студенты откликаются на ваши вакансии" />
        ) : (
          list.map(app => (
            <Card key={app.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Студент ID: {app.student_id}</p>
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
                    {app.status === 'pending' && 'Новая'}
                    {app.status === 'viewed' && 'Просмотрено'}
                    {app.status === 'accepted' && 'Принято'}
                    {app.status === 'rejected' && 'Отклонено'}
                  </Badge>
                </div>
                {app.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(app.id, 'viewed')}>
                      Просмотрено
                    </Button>
                    <Button size="sm" onClick={() => updateStatus(app.id, 'accepted')}>
                      Принять
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => updateStatus(app.id, 'rejected')}>
                      Отклонить
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
