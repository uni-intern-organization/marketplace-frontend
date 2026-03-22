import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { JobPostForm, type JobFormData } from '../../components/forms/JobPostForm'
import { PageLoading } from '../../components/ui/Loading'

export function EditJob() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useLocale()
  const [job, setJob] = useState<Vacancy | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    vacanciesApi
      .getById(id)
      .then(({ data }) => setJob(data))
      .catch(() => setJob(null))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (data: JobFormData) => {
    if (!id) return
    setSaving(true)
    try {
      await vacanciesApi.update(id, {
        title: data.title,
        company_name: data.company_name || undefined,
        description: data.description,
        required_skills: data.required_skills,
        location: data.location,
        employment_type: data.employment_type,
        min_experience_years: data.min_experience_years ?? 0,
      })
      toast.success(t('recruiter.vacancyUpdated'))
      navigate('/recruiter/jobs')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('profile.saveError'))
      throw e
    } finally {
      setSaving(false)
    }
  }

  if (loading || !job) return <PageLoading />

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{t('recruiter.editVacancy')}</h1>
      <div className="mt-6 max-w-2xl">
        <JobPostForm
          defaultValues={{
            title: job.title,
            company_name: (job as Vacancy & { company_name?: string }).company_name ?? '',
            description: job.description ?? '',
            required_skills: job.required_skills ?? '',
            location: job.location ?? '',
            employment_type: job.employment_type ?? '',
            min_experience_years: job.min_experience_years,
          }}
          onSubmit={handleSubmit}
          loading={saving}
        />
      </div>
    </div>
  )
}
