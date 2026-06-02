import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function ForgotPasswordPage() {
  const { t } = useLocale()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    try {
      await authApi.forgotPassword(email.trim())
      setSent(true)
      toast.success(t('auth.forgotSent'))
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
      <Card className="w-full p-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('auth.forgotPassword')}</h1>
        <p className="mt-2 text-sm text-slate-600">{t('auth.forgotHint')}</p>
        {sent ? (
          <p className="mt-4 text-sm text-green-700">{t('auth.forgotSent')}</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label={t('auth.email')}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" loading={loading}>
              {t('auth.forgotSubmit')}
            </Button>
          </form>
        )}
        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-indigo-600 hover:underline">{t('auth.backToLogin')}</Link>
        </p>
      </Card>
    </div>
  )
}
