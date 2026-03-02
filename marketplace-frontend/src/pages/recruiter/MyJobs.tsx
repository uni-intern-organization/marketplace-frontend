import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDate } from '../../utils/helpers'
import { parseSkills } from '../../utils/helpers'

export function MyJobs() {
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    vacanciesApi.getMine().then(({ data }) => setJobs(data)).catch(() => setJobs([])).finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить вакансию?')) return
    try {
      await vacanciesApi.delete(id)
      toast.success('Вакансия удалена')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
    }
  }

  if (loading) return <PageLoading />

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Мои вакансии</h1>
        <Link to="/recruiter/jobs/new">
          <Button>Создать вакансию</Button>
        </Link>
      </div>
      <div className="mt-6 space-y-4">
        {jobs.length === 0 ? (
          <EmptyState
            title="Вакансий пока нет"
            description="Создайте первую вакансию"
            action={
              <Link to="/recruiter/jobs/new">
                <Button>Создать вакансию</Button>
              </Link>
            }
          />
        ) : (
          jobs.map(job => (
            <Card key={job.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-800">{job.title || 'Без названия'}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{job.description || '—'}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {parseSkills(job.required_skills).slice(0, 3).map(s => (
                      <Badge key={s} variant="info">{s}</Badge>
                    ))}
                    {job.location && <Badge>{job.location}</Badge>}
                    {job.employment_type && <Badge>{job.employment_type}</Badge>}
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{formatDate(job.created_at)}</p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/recruiter/jobs/${job.id}/candidates`}>
                    <Button variant="outline" size="sm">Кандидаты</Button>
                  </Link>
                  <Link to={`/recruiter/jobs/${job.id}/edit`}>
                    <Button variant="ghost" size="sm">Изменить</Button>
                  </Link>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(job.id)}>
                    Удалить
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
