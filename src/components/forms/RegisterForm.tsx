import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLocale } from '../../contexts/LocaleContext'
import { NETWORK_ERROR_CODE } from '../../api/client'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import type { Role } from '../../types'
import { ROLES } from '../../utils/constants'

type FormData = { email: string; password: string; role: string }

interface RegisterFormProps {
  onSubmit: (email: string, password: string, role: Role) => Promise<void>
  loading?: boolean
}

// Map backend error messages to translation keys
const errorMessageMap: Record<string, string> = {
  'user already registered': 'auth.userAlreadyRegistered',
  'email and password required': 'auth.emailPasswordRequired',
  'invalid body': 'auth.invalidBody',
  'method not allowed': 'auth.methodNotAllowed',
  'internal error': 'auth.internalError',
  'failed to create user': 'auth.failedToCreateUser',
  'role must be student, recruiter or admin': 'auth.invalidRole',
  'invalid credentials': 'auth.invalidCredentials',
}

export function RegisterForm({ onSubmit, loading }: RegisterFormProps) {
  const { t } = useLocale()
  const schema = useMemo(
    () =>
      z.object({
        email: z.string().min(1, t('auth.enterEmail')).email(t('auth.invalidEmail')),
        password: z.string().min(6, t('auth.passwordMinLength')),
        role: z.enum(['student', 'recruiter', 'admin']),
      }),
    [t]
  )
  const roleOptions = useMemo(
    () =>
      ROLES.map(r => ({
        value: r,
        label: t(`auth.role${r === 'student' ? 'Student' : r === 'recruiter' ? 'Recruiter' : 'Admin'}`),
      })),
    [t]
  )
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
      const msg = e instanceof Error ? e.message : t('auth.registerError')
      
      // Check if it's a network error
      if (msg === NETWORK_ERROR_CODE) {
        setError('root', { message: t('common.networkError') })
        return
      }
      
      // Check if message matches a known error message
      const translationKey = errorMessageMap[msg.toLowerCase()]
      if (translationKey) {
        setError('root', { message: t(translationKey) })
      } else {
        // Fallback to the original message or default error
        setError('root', { message: msg || t('auth.registerError') })
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label={t('auth.email')}
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label={t('auth.password')}
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Select
        label={t('auth.role')}
        options={roleOptions}
        error={errors.role?.message}
        {...register('role')}
      />
      {errors.root && (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      )}
      <Button type="submit" className="w-full" loading={loading}>
        {t('auth.register')}
      </Button>
    </form>
  )
}
