import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function ResetPasswordPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token) {
      toast.error(t('auth.resetInvalidToken'))
      return
    }
    if (password.length < 8) {
      toast.error(t('auth.passwordMinLength'))
      return
    }
    if (password !== confirm) {
      toast.error(t('auth.passwordMismatch'))
      return
    }
    setLoading(true)
    try {
      await authApi.resetPassword(token, password)
      toast.success(t('auth.resetSuccess'))
      navigate('/login', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
      <Card className="w-full p-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('auth.resetPassword')}</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label={t('auth.newPassword')}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Input
            label={t('auth.confirmPassword')}
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" loading={loading} disabled={!token}>
            {t('auth.resetSubmit')}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-indigo-600 hover:underline">{t('auth.backToLogin')}</Link>
        </p>
      </Card>
    </div>
  )
}
