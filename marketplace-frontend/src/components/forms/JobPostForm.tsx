import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { EMPLOYMENT_TYPES } from '../../utils/constants'

const schema = z.object({
  title: z.string().min(1, 'Введите название'),
  description: z.string().optional(),
  required_skills: z.string().optional(),
  location: z.string().optional(),
  employment_type: z.string().optional(),
  min_experience_years: z.coerce.number().min(0).optional(),
})

export type JobFormData = z.infer<typeof schema>

const employmentOptions = EMPLOYMENT_TYPES.map(t => ({ value: t, label: t }))

interface JobPostFormProps {
  defaultValues?: Partial<JobFormData>
  onSubmit: (data: JobFormData) => Promise<void>
  loading?: boolean
}

export function JobPostForm({ defaultValues, onSubmit, loading }: JobPostFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues ?? {
      employment_type: 'hybrid',
      min_experience_years: 0,
    },
  })

  const onFormSubmit = async (data: JobFormData) => {
    try {
      await onSubmit({
        ...data,
        min_experience_years: data.min_experience_years ?? 0,
      })
    } catch (e) {
      setError('root', { message: e instanceof Error ? e.message : 'Ошибка сохранения' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label="Название вакансии"
        error={errors.title?.message}
        {...register('title')}
      />
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Описание</label>
        <textarea
          rows={4}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          {...register('description')}
        />
      </div>
      <Input
        label="Требуемые навыки (через запятую)"
        {...register('required_skills')}
      />
      <Input label="Город" {...register('location')} />
      <Select
        label="Тип занятости"
        options={employmentOptions}
        {...register('employment_type')}
      />
      <Input
        label="Минимальный опыт (лет)"
        type="number"
        min={0}
        {...register('min_experience_years')}
      />
      {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}
      <Button type="submit" loading={loading}>
        Сохранить
      </Button>
    </form>
  )
}
