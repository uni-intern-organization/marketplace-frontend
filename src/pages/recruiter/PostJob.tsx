import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, authApi, billingApi } from '../../api'
import { ApiError } from '../../api/client'
import { showBillingUpsellToast } from '../../utils/billingToast'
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
  const [atVacancyLimit, setAtVacancyLimit] = useState(false)
  const [listingTier, setListingTier] = useState<'basic' | 'standard' | 'premium'>('basic')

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

  useEffect(() => {
    billingApi
      .getMe()
      .then(({ data }) => {
        if (!data.is_pro && data.max_vacancies >= 0 && data.vacancy_count >= data.max_vacancies) {
          setAtVacancyLimit(true)
        }
      })
      .catch(() => {})
  }, [])

  const missingCompanyAlert = useMemo(() => !companyName.trim(), [companyName])

  const handleSubmit = async (data: JobFormData) => {
    setLoading(true)
    try {
      const { data: created } = await vacanciesApi.create({
        title: data.title,
        company_name: data.company_name,
        description: data.description,
        required_skills: data.required_skills,
        location: data.location,
        employment_type: data.employment_type,
        min_experience_years: data.min_experience_years ?? 0,
        listing_tier: listingTier,
      })
      if (listingTier !== 'basic') {
        await billingApi.publishVacancy(created.id, listingTier)
      }
      toast.success(t('recruiter.vacancyCreated'))
      navigate('/recruiter/jobs')
    } catch (e) {
      if (e instanceof ApiError && e.code) {
        showBillingUpsellToast(t, navigate, e)
      } else {
        toast.error(e instanceof Error ? e.message : t('profile.saveError'))
      }
      throw e
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{t('recruiter.newVacancy')}</h1>
      {atVacancyLimit && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {t('billing.limitReached')}{' '}
          <button type="button" className="font-semibold underline" onClick={() => navigate('/recruiter/billing')}>
            {t('billing.upgradeCta')}
          </button>
        </div>
      )}
      {missingCompanyAlert && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ Название компании не указано в профиле. Заполните его в разделе "О компании" или введите здесь.
          </p>
        </div>
      )}
      <div className="mt-4 max-w-2xl">
        <label className="block text-sm font-medium text-slate-700 mb-1">Уровень размещения</label>
        <select
          className="w-full rounded border border-slate-300 px-3 py-2 mb-4"
          value={listingTier}
          onChange={(e) => setListingTier(e.target.value as typeof listingTier)}
        >
          <option value="basic">Basic</option>
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
        </select>
      </div>
      <div className="max-w-2xl">
        <JobPostForm 
          onSubmit={handleSubmit} 
          loading={loading}
          defaultValues={{ company_name: companyName }}
        />
      </div>
    </div>
  )
}
