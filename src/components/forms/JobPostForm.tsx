import { useEffect, useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { EMPLOYMENT_TYPES, CITIES_KZ } from '../../utils/constants'

export type JobFormData = {
  title: string
  company_name: string
  description: string
  required_skills: string
  location: string
  employment_type: string
  min_experience_years?: number
}


interface JobPostFormProps {
  defaultValues?: Partial<JobFormData>
  onSubmit: (data: JobFormData) => Promise<void>
  loading?: boolean
}

export function JobPostForm({ defaultValues, onSubmit, loading }: JobPostFormProps) {
  const { t } = useLocale()
  const schema = useMemo(
    () =>
      z.object({
        title: z.string().min(1, t('jobs.titleRequired')),
        company_name: z.string().min(1, t('jobs.companyRequired')),
        description: z.string().min(1, t('jobs.descriptionRequired')),
        required_skills: z.string().min(1, t('jobs.skillsRequired')),
        location: z.string().min(1, t('jobs.locationRequired')),
        employment_type: z.string().min(1, t('jobs.employmentTypeRequired')),
        min_experience_years: z.coerce.number().min(0).optional(),
      }),
    [t]
  )
  const cityOptions = [
    { value: '', label: `— ${t('jobs.locationRequired')} —` },
    ...CITIES_KZ.map(c => ({ value: c, label: c })),
  ]
  const employmentOptions = [
    { value: '', label: `— ${t('jobs.employmentTypeRequired')} —` },
    ...EMPLOYMENT_TYPES.map(emp => ({ value: emp, label: t(`employment.${emp}`) })),
  ]
  const experienceOptions = [
    { value: '0', label: t('common.noExperienceRequired') },
    ...Array.from({ length: 11 }, (_, i) => i + 1).map((n) => ({
      value: String(n),
      label: `${n} ${t('candidates.years')}`,
    })),
  ]
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: defaultValues?.title ?? '',
      company_name: defaultValues?.company_name ?? '',
      description: defaultValues?.description ?? '',
      required_skills: defaultValues?.required_skills ?? '',
      location: defaultValues?.location ?? '',
      employment_type: defaultValues?.employment_type ?? '',
      min_experience_years: defaultValues?.min_experience_years ?? 0,
    },
  })

  /** defaultValues с родителя приходят после async (профиль) — подставляем в поле */
  useEffect(() => {
    const name = defaultValues?.company_name?.trim()
    if (name) {
      setValue('company_name', name, { shouldValidate: true, shouldDirty: false })
    }
  }, [defaultValues?.company_name, setValue])

  const onFormSubmit = async (data: JobFormData) => {
    try {
      await onSubmit({
        ...data,
        min_experience_years: data.min_experience_years ?? 0,
      })
    } catch (e) {
      setError('root', { message: e instanceof Error ? e.message : t('profile.saveError') })
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      {/* Основная информация */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Основная информация</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={t('jobs.jobTitle')}
            error={errors.title?.message}
            placeholder="Например: Senior React Developer"
            {...register('title')}
          />
          <Input
            label={t('jobs.companyName')}
            error={errors.company_name?.message}
            placeholder="Название компании"
            {...register('company_name')}
          />
        </div>
      </div>

      {/* Описание работы */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Описание должности</h3>
        
        <div className="w-full">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            {t('jobs.description')}
          </label>
          <textarea
            rows={5}
            placeholder="Опишите задачи, требования, условия работы, преимущества..."
            className={`w-full rounded-lg border px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-vertical ${
              errors.description ? 'border-red-500 bg-red-50/30 animate-shake' : 'border-slate-300'
            }`}
            {...register('description')}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>
      </div>

      {/* Требования */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Требования к кандидату</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label={t('jobs.requiredSkills')}
              error={errors.required_skills?.message}
              placeholder="React, TypeScript, Node.js..."
              {...register('required_skills')}
            />
          </div>
          <Controller
            name="min_experience_years"
            control={control}
            render={({ field }) => (
              <Select
                label={t('jobs.minExperience')}
                options={experienceOptions}
                value={String(field.value ?? 0)}
                onChange={(e) => field.onChange(parseInt(e.target.value, 10) || 0)}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>
      </div>

      {/* Условия работы */}
      <div className="border-b pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Условия работы</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Controller
            name="employment_type"
            control={control}
            render={({ field }) => (
              <Select
                label={t('jobs.employmentType')}
                options={employmentOptions}
                value={field.value ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.employment_type?.message}
              />
            )}
          />
          <Controller
            name="location"
            control={control}
            render={({ field }) => (
              <Select
                label={t('common.city')}
                options={cityOptions}
                value={field.value ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.location?.message}
              />
            )}
          />
        </div>
      </div>

      {/* Ошибки и кнопка */}
      {errors.root && <p className="text-sm text-red-600 bg-red-50 p-3 rounded">{errors.root.message}</p>}
      
      <div className="flex gap-4">
        <Button type="submit" loading={loading} className="flex-1">
          {t('common.save')}
        </Button>
        <Button type="reset" variant="outline" className="flex-1">
          {t('common.cancel')}
        </Button>
      </div>
    </form>
  )
}
