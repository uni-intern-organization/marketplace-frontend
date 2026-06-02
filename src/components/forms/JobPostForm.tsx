import { useEffect, useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Alert, Divider, Row, Col, Space } from 'antd'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../ui/Button'
import { Input, TextArea } from '../ui/Input'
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
    ...CITIES_KZ.map((c) => ({ value: c, label: c })),
  ]
  const employmentOptions = [
    { value: '', label: `— ${t('jobs.employmentTypeRequired')} —` },
    ...EMPLOYMENT_TYPES.map((emp) => ({ value: emp, label: t(`employment.${emp}`) })),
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
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <Divider plain>Основная информация</Divider>
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Input
            label={t('jobs.jobTitle')}
            error={errors.title?.message}
            placeholder="Например: Senior React Developer"
            {...register('title')}
          />
        </Col>
        <Col xs={24} md={12}>
          <Input
            label={t('jobs.companyName')}
            error={errors.company_name?.message}
            placeholder="Название компании"
            {...register('company_name')}
          />
        </Col>
      </Row>

      <Divider plain>Описание должности</Divider>
      <TextArea
        label={t('jobs.description')}
        rows={5}
        error={errors.description?.message}
        placeholder="Опишите задачи, требования, условия работы, преимущества..."
        {...register('description')}
      />

      <Divider plain>Требования к кандидату</Divider>
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Input
            label={t('jobs.requiredSkills')}
            error={errors.required_skills?.message}
            placeholder="React, TypeScript, Node.js..."
            {...register('required_skills')}
          />
        </Col>
        <Col xs={24} md={12}>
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
        </Col>
      </Row>

      <Divider plain>Условия работы</Divider>
      <Row gutter={16}>
        <Col xs={24} md={12}>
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
        </Col>
        <Col xs={24} md={12}>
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
        </Col>
      </Row>

      {errors.root && (
        <Alert type="error" message={errors.root.message} showIcon style={{ marginTop: 16 }} />
      )}

      <Space style={{ width: '100%', marginTop: 24 }} size="middle">
        <Button type="submit" loading={loading} style={{ flex: 1 }}>
          {t('common.save')}
        </Button>
        <Button type="reset" variant="outline" style={{ flex: 1 }}>
          {t('common.cancel')}
        </Button>
      </Space>
    </form>
  )
}
