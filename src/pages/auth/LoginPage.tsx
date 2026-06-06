import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, roleHome } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { LoginForm } from '../../components/forms/LoginForm'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function LoginPage() {
  const { login, isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [needs2FA, setNeeds2FA] = useState(false)
  const [pendingEmail, setPendingEmail] = useState('')
  const [pendingPassword, setPendingPassword] = useState('')
  const [totpCode, setTotpCode] = useState('')
  const location = useLocation()
  const fromApply = (location.state as { from?: string } | null)?.from === 'apply'
  const [showHint, setShowHint] = useState(fromApply)

  if (isAuthenticated && role) {
    navigate(roleHome(role), { replace: true })
    return null
  }

  const finishLogin = (user: { role: import('../../types').Role }) => {
    navigate(roleHome(user.role), { replace: true })
  }

  const handleLogin = async (email: string, password: string) => {
    setLoading(true)
    try {
      const user = await login(email, password)
      finishLogin(user)
    } catch (e) {
      if (e instanceof Error && e.message === 'requires_2fa') {
        setPendingEmail(email)
        setPendingPassword(password)
        setNeeds2FA(true)
      } else {
        throw e
      }
    } finally {
      setLoading(false)
    }
  }

  const handle2FA = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(pendingEmail, pendingPassword, totpCode.trim())
      finishLogin(user)
    } catch (err) {
      throw err
    } finally {
      setLoading(false)
    }
  }

  const { t } = useLocale()

  useEffect(() => {
    if (!fromApply) return
    setShowHint(true)
    const timer = setTimeout(() => setShowHint(false), 6000)
    return () => clearTimeout(timer)
  }, [fromApply])

  return (
    <div className="editorial-auth relative min-h-[80vh] overflow-hidden bg-slate-900">
      <img
        src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=1600&auto=format&fit=crop&q=80"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-indigo-900/80" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
        <div className="editorial-auth-card rounded-xl border border-slate-200/80 bg-white/95 p-8 shadow-xl backdrop-blur-sm">
          {showHint && (
            <div className="mb-4 transform rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-800 shadow-sm transition-all duration-300 ease-out sm:text-sm">
              {t('home.signInToApply')}
            </div>
          )}
          <h1 className="mb-6 text-2xl font-bold text-slate-800">{t('auth.login')}</h1>
          {needs2FA ? (
            <form onSubmit={handle2FA} className="space-y-4">
              <p className="text-sm text-slate-600">{t('auth.enterTotp')}</p>
              <Input
                label={t('auth.totpCode')}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                maxLength={6}
              />
              <Button type="submit" className="w-full" loading={loading}>{t('auth.verify2FA')}</Button>
              <Button type="button" variant="ghost" className="w-full" onClick={() => setNeeds2FA(false)}>
                {t('common.back')}
              </Button>
            </form>
          ) : (
            <LoginForm onSubmit={handleLogin} loading={loading} />
          )}
          <p className="mt-4 text-center text-sm text-slate-600">
            <Link to="/forgot-password" className="font-medium text-indigo-600 hover:text-indigo-500">
              {t('auth.forgotLink')}
            </Link>
          </p>
          <p className="mt-2 text-center text-sm text-slate-600">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
              {t('auth.registerPrompt')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
