import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, applicationsApi } from '../../api'
import type { Vacancy } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { parseSkills } from '../../utils/helpers'

export function JobDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { userId } = useAuth()
  const [job, setJob] = useState<Vacancy | null>(null)
  const [loading, setLoading] = useState(true)
  const [coverLetter, setCoverLetter] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    vacanciesApi
      .getById(id)
      .then(({ data }) => { if (!cancelled) setJob(data) })
      .catch(() => { if (!cancelled) setJob(null) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [id])

  const handleApply = async () => {
    if (!job || !userId) return
    setSubmitting(true)
    try {
      await applicationsApi.create({
        recruiter_id: job.recruiter_id,
        cover_letter: coverLetter || undefined,
      })
      toast.success('Заявка отправлена')
      navigate('/student/applications')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка отправки')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !job) return <PageLoading />

  const skills = parseSkills(job.required_skills)

  return (
    <div>
      <Card className="max-w-3xl">
        <div className="mb-4 flex flex-wrap gap-2">
          {skills.map(s => <Badge key={s} variant="info">{s}</Badge>)}
          {job.location && <Badge>{job.location}</Badge>}
          {job.employment_type && <Badge>{job.employment_type}</Badge>}
          {job.min_experience_years > 0 && (
            <Badge>Опыт от {job.min_experience_years} лет</Badge>
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-800">{job.title || 'Без названия'}</h1>
        <p className="mt-4 whitespace-pre-wrap text-slate-600">{job.description || '—'}</p>
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700">Сопроводительное письмо (необязательно)</label>
          <textarea
            value={coverLetter}
            onChange={e => setCoverLetter(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            placeholder="Расскажите, почему вы подходите..."
          />
        </div>
        <div className="mt-6 flex gap-3">
          <Button onClick={handleApply} loading={submitting}>
            Откликнуться
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            Назад
          </Button>
        </div>
      </Card>
    </div>
  )
}
