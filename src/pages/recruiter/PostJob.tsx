import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, authApi } from '../../api'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { JobPostForm, type JobFormData } from '../../components/forms/JobPostForm'
import type { RecruiterProfileResponse } from '../../types/profile'

function isRecruiterProfile(p: unknown): p is RecruiterProfileResponse {
  return typeof p === 'object' && p !== null && 'company_name' in p
}

export function PostJob() {
  const navigate = useNavigate()
  const { t } = useLocale()
  const { profile: contextProfile } = useAuth()
  const [loading, setLoading] = useState(false)
  const [companyName, setCompanyName] = useState('')

  /** Сначала из контекста (уже после /api/me), иначе догружаем */
  useEffect(() => {
    if (isRecruiterProfile(contextProfile) && contextProfile.company_name?.trim()) {
      setCompanyName(contextProfile.company_name.trim())
      return
    }
    let cancelled = false
    ;(async () => {
      try {
        const { data } = await authApi.getMe()
        const profile = data.profile
        if (!cancelled && isRecruiterProfile(profile) && profile.company_name?.trim()) {
          setCompanyName(profile.company_name.trim())
        }
      } catch {
        /* оставляем пустым */
      }
    })()
    return () => {
      cancelled = true
    }
  }, [contextProfile])

  const missingCompanyAlert = useMemo(() => !companyName.trim(), [companyName])

  const handleSubmit = async (data: JobFormData) => {
    setLoading(true)
    try {
      await vacanciesApi.create({
        title: data.title,
        company_name: data.company_name,
        description: data.description,
        required_skills: data.required_skills,
        location: data.location,
        employment_type: data.employment_type,
        min_experience_years: data.min_experience_years ?? 0,
      })
      toast.success(t('recruiter.vacancyCreated'))
      navigate('/recruiter/jobs')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('profile.saveError'))
      throw e
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{t('recruiter.newVacancy')}</h1>
      {missingCompanyAlert && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ Название компании не указано в профиле. Заполните его в разделе "О компании" или введите здесь.
          </p>
        </div>
      )}
      <div className="mt-6 max-w-2xl">
        <JobPostForm 
          onSubmit={handleSubmit} 
          loading={loading}
          defaultValues={{ company_name: companyName }}
        />
      </div>
    </div>
  )
}
