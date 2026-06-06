import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { RegisterForm } from '../../components/forms/RegisterForm'
import type { Role } from '../../types'

export function RegisterPage() {
  const { register: doRegister, isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    const to = role === 'student' ? '/student' : role === 'recruiter' ? '/recruiter' : '/'
    navigate(to, { replace: true })
    return null
  }

  const handleRegister = async (email: string, password: string, role: Role) => {
    setLoading(true)
    try {
      const user = await doRegister(email, password, role)
      const dest = user.role === 'student' ? '/student' : user.role === 'recruiter' ? '/recruiter' : '/'
      navigate(dest, { replace: true })
    } finally {
      setLoading(false)
    }
  }

  const { t } = useLocale()
  return (
    <div className="editorial-auth relative min-h-[80vh] overflow-hidden bg-slate-900">
      <img
        src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1600&auto=format&fit=crop&q=80"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-slate-900/70 to-slate-900/85" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
        <div className="editorial-auth-card rounded-xl border border-slate-200/80 bg-white/95 p-8 shadow-xl backdrop-blur-sm">
          <h1 className="mb-6 text-2xl font-bold text-slate-800">{t('auth.register')}</h1>
          <RegisterForm onSubmit={handleRegister} loading={loading} />
          <p className="mt-4 text-center text-sm text-slate-600">
            {t('auth.haveAccount')}{' '}
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
              {t('auth.loginPrompt')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
