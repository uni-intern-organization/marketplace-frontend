import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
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

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Регистрация</h1>
        <RegisterForm onSubmit={handleRegister} loading={loading} />
        <p className="mt-4 text-center text-sm text-slate-600">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}
