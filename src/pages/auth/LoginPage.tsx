import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { LoginForm } from '../../components/forms/LoginForm'

export function LoginPage() {
  const { login, isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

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

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Вход</h1>
        <LoginForm onSubmit={handleLogin} loading={loading} />
        <p className="mt-4 text-center text-sm text-slate-600">
          Нет аккаунта?{' '}
          <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  )
}
