import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, applicationsApi } from '../../api'
import type { Vacancy } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { parseSkills } from '../../utils/helpers'
import { VacancyReviewsSection } from '../../components/vacancy/VacancyReviewsSection'

export function JobDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { userId, isAuthenticated } = useAuth()
  const { t } = useLocale()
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
    if (!job) return
    if (!userId) {
      toast(t('home.signInToApply'), {
        icon: '✨',
        duration: 4000,
      })
      setTimeout(() => {
        navigate('/login', { state: { from: 'apply', jobId: job.id } })
      }, 500)
      return
    }
    setSubmitting(true)
    try {
      await applicationsApi.create({
        recruiter_id: job.recruiter_id,
        vacancy_id: job.id,
        cover_letter: coverLetter || undefined,
      })
      toast.success(t('jobs.applicationSent'))
      navigate('/student/applications')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('jobs.applicationError'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !job) return <PageLoading />

  const skills = parseSkills(job.required_skills)

  return (
    <div className="space-y-0">
      <Card className="max-w-3xl">
        <div className="mb-4 flex flex-wrap gap-2">
          {skills.map(s => <Badge key={s} variant="info">{s}</Badge>)}
          {job.location && <Badge>{job.location}</Badge>}
          {job.employment_type && <Badge>{t(`employment.${job.employment_type}`)}</Badge>}
          {job.min_experience_years > 0 && (
            <Badge>{t('jobs.experienceFrom')} {job.min_experience_years} {t('candidates.years')}</Badge>
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-800">{job.title || t('common.noResults')}</h1>
        <p className="mt-4 whitespace-pre-wrap text-slate-600">{job.description || '—'}</p>
        {isAuthenticated && userId && (
          <p className="mt-4 text-sm text-slate-600">
            <Link
              to={`/career-chat?vacancy=${encodeURIComponent(job.id)}`}
              className="font-medium text-indigo-600 hover:underline"
            >
              {t('nav.careerChat')} →
            </Link>
          </p>
        )}
        {!isAuthenticated || !userId ? (
          <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50/60 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">{t('jobs.applyGuestTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{t('jobs.applyGuestBody')}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/login"
                state={{ from: 'apply', jobId: job.id }}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-base font-medium text-white transition-colors hover:bg-indigo-700"
              >
                {t('jobs.applyLoginCta')}
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-lg border-2 border-indigo-600 px-4 py-2 text-base font-medium text-indigo-600 transition-colors hover:bg-indigo-50"
              >
                {t('jobs.applyRegisterCta')}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700">{t('jobs.coverLetter')}</label>
              <textarea
                value={coverLetter}
                onChange={e => setCoverLetter(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder={t('jobs.coverLetterPlaceholder')}
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={handleApply} loading={submitting}>
                {t('jobs.apply')}
              </Button>
            </div>
          </>
        )}
        <div className="mt-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            {t('common.back')}
          </Button>
        </div>
      </Card>
      <VacancyReviewsSection vacancyId={job.id} />
    </div>
  )
}
