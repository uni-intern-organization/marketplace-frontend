import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { LoginForm } from '../../components/forms/LoginForm'

export function LoginPage() {
  const { login, isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const location = useLocation()
  const fromApply = (location.state as { from?: string } | null)?.from === 'apply'
  const [showHint, setShowHint] = useState(fromApply)

  if (isAuthenticated) {
    const to = role === 'student' ? '/student' : role === 'recruiter' ? '/recruiter' : '/'
    navigate(to, { replace: true })
    return null
  }

  const handleLogin = async (email: string, password: string) => {
    setLoading(true)
    try {
      const user = await login(email, password)
      const dest = user.role === 'student' ? '/student' : user.role === 'recruiter' ? '/recruiter' : '/'
      navigate(dest, { replace: true })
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
    <div className="relative min-h-[80vh] overflow-hidden bg-slate-900">
      <img
        src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=1600&auto=format&fit=crop&q=80"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-indigo-900/80" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
        <div className="rounded-xl border border-slate-200/80 bg-white/95 p-8 shadow-xl backdrop-blur-sm">
          {showHint && (
            <div className="mb-4 transform rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-800 shadow-sm transition-all duration-300 ease-out sm:text-sm">
              {t('home.signInToApply')}
            </div>
          )}
          <h1 className="mb-6 text-2xl font-bold text-slate-800">{t('auth.login')}</h1>
          <LoginForm onSubmit={handleLogin} loading={loading} />
          <p className="mt-4 text-center text-sm text-slate-600">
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
