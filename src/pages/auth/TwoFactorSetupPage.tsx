import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authApi } from '../../api'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { ProtectedRoute } from '../../components/ProtectedRoute'

function TwoFactorSetupContent() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const { role } = useAuth()
  const [secret, setSecret] = useState('')
  const [otpUrl, setOtpUrl] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [setupLoading, setSetupLoading] = useState(false)

  const startSetup = async () => {
    setSetupLoading(true)
    try {
      const { data } = await authApi.setup2FA()
      setSecret(data.secret)
      setOtpUrl(data.otpauth_url)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    } finally {
      setSetupLoading(false)
    }
  }

  const verify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return
    setLoading(true)
    try {
      await authApi.verify2FA(code.trim())
      toast.success(t('auth.twoFactorEnabled'))
      navigate(role === 'recruiter' ? '/recruiter' : '/student', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800">{t('auth.setup2FA')}</h1>
      <Card className="space-y-4 p-6">
        <p className="text-sm text-slate-600">{t('auth.setup2FAHint')}</p>
        {!secret ? (
          <Button onClick={startSetup} loading={setupLoading}>{t('auth.generateSecret')}</Button>
        ) : (
          <>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">{t('auth.totpSecret')}</p>
              <p className="mt-1 break-all font-mono text-sm">{secret}</p>
              {otpUrl && (
                <a href={otpUrl} className="mt-2 inline-block text-sm text-indigo-600 hover:underline">
                  {t('auth.openAuthenticator')}
                </a>
              )}
            </div>
            <form onSubmit={verify} className="space-y-4">
              <Input
                label={t('auth.totpCode')}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="000000"
                maxLength={6}
              />
              <Button type="submit" loading={loading}>{t('auth.verify2FA')}</Button>
            </form>
          </>
        )}
        <Link to="/settings/notifications" className="text-sm text-indigo-600 hover:underline">
          {t('common.back')}
        </Link>
      </Card>
    </div>
  )
}

export function TwoFactorSetupPage() {
  return (
    <ProtectedRoute allowedRoles={['student', 'recruiter', 'moderator', 'admin']}>
      <TwoFactorSetupContent />
    </ProtectedRoute>
  )
}
