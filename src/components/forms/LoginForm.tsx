import { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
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
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const onFormSubmit = async (data: FormData) => {
    try {
      await onSubmit(data.email.trim(), data.password)
    } catch (e) {
      const rawMsg = e instanceof Error ? e.message : ''

      if (rawMsg === NETWORK_ERROR_CODE) {
        setError('root', { message: t('common.networkError') })
        return
      }

      const translationKey = errorMessageMap[rawMsg.toLowerCase()]
      if (translationKey) {
        setError('root', { message: t(translationKey) })
      } else {
        setError('root', { message: t('auth.loginError') })
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <Input
            label={t('auth.email')}
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            name={field.name}
          />
        )}
      />
      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <Input
            label={t('auth.password')}
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            name={field.name}
          />
        )}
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
