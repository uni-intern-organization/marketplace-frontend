import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import type { Role } from '../../types'
import { ROLES } from '../../utils/constants'

const schema = z.object({
  email: z.string().min(1, 'Введите email').email('Некорректный email'),
  password: z.string().min(6, 'Пароль не менее 6 символов'),
  role: z.enum(['student', 'recruiter', 'admin']),
})

type FormData = z.infer<typeof schema>

interface RegisterFormProps {
  onSubmit: (email: string, password: string, role: Role) => Promise<void>
  loading?: boolean
}

const roleOptions = ROLES.map(r => ({
  value: r,
  label: r === 'student' ? 'Студент' : r === 'recruiter' ? 'Рекрутер' : 'Администратор',
}))

export function RegisterForm({ onSubmit, loading }: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'student' },
  })

  const onFormSubmit = async (data: FormData) => {
    try {
      await onSubmit(data.email, data.password, data.role as Role)
    } catch (e) {
      setError('root', { message: e instanceof Error ? e.message : 'Ошибка регистрации' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Пароль"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Select
        label="Роль"
        options={roleOptions}
        error={errors.role?.message}
        {...register('role')}
      />
      {errors.root && (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      )}
      <Button type="submit" className="w-full" loading={loading}>
        Зарегистрироваться
      </Button>
    </form>
  )
}
