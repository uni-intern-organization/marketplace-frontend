import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLocale } from '../../contexts/LocaleContext'
import { NETWORK_ERROR_CODE } from '../../api/client'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

type FormData = { email: string; password: string }

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
  loading?: boolean
}

// Map backend error messages to translation keys
const errorMessageMap: Record<string, string> = {
  'invalid credentials': 'auth.invalidCredentials',
  'email and password required': 'auth.emailPasswordRequired',
  'invalid body': 'auth.invalidBody',
  'method not allowed': 'auth.methodNotAllowed',
  'internal error': 'auth.internalError',
}

export function LoginForm({ onSubmit, loading }: LoginFormProps) {
  const { t } = useLocale()
  const schema = useMemo(
    () =>
      z.object({
        email: z.string().min(1, t('auth.enterEmail')).email(t('auth.invalidEmail')),
        password: z.string().min(1, t('auth.enterPassword')),
      }),
    [t]
  )
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onFormSubmit = async (data: FormData) => {
    try {
      await onSubmit(data.email, data.password)
    } catch (e) {
      const rawMsg = e instanceof Error ? e.message : ''
      
      // Check if it's a network error
      if (rawMsg === NETWORK_ERROR_CODE) {
        setError('root', { message: t('common.networkError') })
        return
      }
      
      // Check if message matches a known error message
      const translationKey = errorMessageMap[rawMsg.toLowerCase()]
      if (translationKey) {
        setError('root', { message: t(translationKey) })
      } else {
        // Fallback to default login error
        setError('root', { message: t('auth.loginError') })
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
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />
      {errors.root && (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      )}
      <Button type="submit" className="w-full" loading={loading}>
        {t('auth.login')}
      </Button>
    </form>
  )
}
