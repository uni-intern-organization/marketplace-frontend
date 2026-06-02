import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { vacanciesApi, authApi, billingApi, aiApi } from '../../api'
import { ApiError } from '../../api/client'
import { showBillingUpsellToast } from '../../utils/billingToast'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { JobFormData } from '../../components/forms/JobPostForm'
import type { RecruiterProfileResponse } from '../../types/profile'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'
import { EMPLOYMENT_TYPES, CITIES_KZ } from '../../utils/constants'

const AI_ENABLED = import.meta.env.VITE_AI_ENABLED !== 'false'
const STEPS = 5

function isRecruiterProfile(p: unknown): p is RecruiterProfileResponse {
  return typeof p === 'object' && p !== null && 'company_name' in p
}

export function PostJobWizard() {
  const navigate = useNavigate()
  const { t } = useLocale()
  const { profile: contextProfile } = useAuth()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [listingTier, setListingTier] = useState<'basic' | 'standard' | 'premium'>('basic')
  const [aiSuggestions, setAiSuggestions] = useState('')
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<JobFormData>({
    defaultValues: { min_experience_years: 0, employment_type: 'remote' },
  })

  const values = watch()

  useEffect(() => {
    if (isRecruiterProfile(contextProfile) && contextProfile.company_name?.trim()) {
      setValue('company_name', contextProfile.company_name.trim())
      return
    }
    authApi.getMe().then(({ data }) => {
      const profile = data.profile
      if (isRecruiterProfile(profile) && profile.company_name?.trim()) {
        setValue('company_name', profile.company_name.trim())
      }
    }).catch(() => {})
  }, [contextProfile, setValue])

  const cityOptions = useMemo(
    () => CITIES_KZ.map((c) => ({ value: c, label: c })),
    [],
  )
  const employmentOptions = useMemo(
    () => EMPLOYMENT_TYPES.map((emp) => ({ value: emp, label: t(`employment.${emp}`) })),
    [t],
  )

  const improveWithAi = async () => {
    if (!AI_ENABLED) return
    try {
      const { data } = await aiApi.improveVacancy(values.title, values.description)
      setAiSuggestions(data.suggestions)
    } catch {
      /* optional */
    }
  }

  const onSubmit = async (data: JobFormData) => {
    setLoading(true)
    try {
      const { data: created } = await vacanciesApi.create({
        ...data,
        min_experience_years: data.min_experience_years ?? 0,
        listing_tier: listingTier,
      })
      if (listingTier !== 'basic') {
        await billingApi.publishVacancy(created.id, listingTier)
      }
      toast.success(t('wizard.pendingReview'))
      navigate('/recruiter/jobs')
    } catch (e) {
      if (e instanceof ApiError && e.code) {
        showBillingUpsellToast(t, navigate, e)
      } else {
        toast.error(e instanceof Error ? e.message : t('profile.saveError'))
      }
    } finally {
      setLoading(false)
    }
  }

  const next = () => setStep((s) => Math.min(STEPS, s + 1))
  const prev = () => setStep((s) => Math.max(1, s - 1))

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('wizard.postJob')}</h1>
      <div className="flex gap-2">
        {Array.from({ length: STEPS }, (_, i) => i + 1).map((n) => (
          <div
            key={n}
            className={`h-2 flex-1 rounded ${n <= step ? 'bg-indigo-600' : 'bg-slate-200'}`}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <Card className="space-y-4">
            <h2 className="font-semibold">{t('wizard.step1')}</h2>
            <Input label={t('jobs.jobTitle')} {...register('title', { required: true })} error={errors.title?.message} />
            <Input label={t('jobs.company')} {...register('company_name', { required: true })} error={errors.company_name?.message} />
          </Card>
        )}
        {step === 2 && (
          <Card className="space-y-4">
            <h2 className="font-semibold">{t('wizard.step2')}</h2>
            <div>
              <label className="block text-sm font-medium">{t('jobs.description')}</label>
              <textarea {...register('description', { required: true })} rows={6} className="mt-1 w-full rounded border px-3 py-2 text-sm" />
            </div>
            <Input label={t('jobs.skills')} {...register('required_skills', { required: true })} />
            {AI_ENABLED && (
              <Button type="button" variant="outline" size="sm" onClick={improveWithAi}>
                {t('wizard.aiImprove')}
              </Button>
            )}
            {aiSuggestions && <pre className="rounded bg-slate-50 p-3 text-xs whitespace-pre-wrap">{aiSuggestions}</pre>}
          </Card>
        )}
        {step === 3 && (
          <Card className="space-y-4">
            <h2 className="font-semibold">{t('wizard.step3')}</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('jobs.location')}</label>
              <select {...register('location', { required: true })} className="mt-1 w-full rounded border px-3 py-2 text-sm">
                <option value="">—</option>
                {cityOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('jobs.employmentType')}</label>
              <select {...register('employment_type', { required: true })} className="mt-1 w-full rounded border px-3 py-2 text-sm">
                {employmentOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <Input type="number" label={t('common.minExperience')} {...register('min_experience_years', { valueAsNumber: true })} />
            <Input type="number" label={t('jobs.salaryMin')} {...register('salary_min' as keyof JobFormData, { valueAsNumber: true })} />
            <Input type="number" label={t('jobs.salaryMax')} {...register('salary_max' as keyof JobFormData, { valueAsNumber: true })} />
            <Input type="date" label={t('jobs.applicationDeadline')} {...register('application_deadline' as keyof JobFormData)} />
          </Card>
        )}
        {step === 4 && (
          <Card className="space-y-4">
            <h2 className="font-semibold">{t('wizard.step4')}</h2>
            <select
              className="w-full rounded border px-3 py-2"
              value={listingTier}
              onChange={(e) => setListingTier(e.target.value as typeof listingTier)}
            >
              <option value="basic">Basic</option>
              <option value="standard">Standard</option>
              <option value="premium">Premium</option>
            </select>
            <p className="text-sm text-slate-500">{t('wizard.tierHint')}</p>
          </Card>
        )}
        {step === 5 && (
          <Card className="space-y-3 text-sm">
            <h2 className="font-semibold">{t('wizard.step5')}</h2>
            <p><strong>{values.title}</strong> — {values.company_name}</p>
            <p className="text-slate-600 line-clamp-4">{values.description}</p>
            <p>{values.location} · {values.employment_type} · {listingTier}</p>
            <p className="text-amber-700">{t('wizard.pendingReviewNote')}</p>
          </Card>
        )}

        <div className="mt-6 flex justify-between">
          <Button type="button" variant="outline" disabled={step === 1} onClick={prev}>{t('common.back')}</Button>
          {step < STEPS ? (
            <Button type="button" onClick={next}>{t('wizard.next')}</Button>
          ) : (
            <Button type="submit" loading={loading}>{t('wizard.publish')}</Button>
          )}
        </div>
      </form>
    </div>
  )
}
