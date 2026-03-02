import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../ui/Button'

export function Navbar() {
  const { isAuthenticated, role, email, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Стажировки
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-600">{email}</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                {role === 'student' ? 'Студент' : role === 'recruiter' ? 'Рекрутер' : 'Админ'}
              </span>
              {role === 'student' && (
                <>
                  <Link to="/student" className="text-sm text-slate-600 hover:text-indigo-600">
                    Кабинет
                  </Link>
                  <Link to="/student/jobs" className="text-sm text-slate-600 hover:text-indigo-600">
                    Вакансии
                  </Link>
                  <Link to="/student/recommendations" className="text-sm text-slate-600 hover:text-indigo-600">
                    Рекомендации
                  </Link>
                </>
              )}
              {role === 'recruiter' && (
                <>
                  <Link to="/recruiter" className="text-sm text-slate-600 hover:text-indigo-600">
                    Кабинет
                  </Link>
                  <Link to="/recruiter/jobs" className="text-sm text-slate-600 hover:text-indigo-600">
                    Мои вакансии
                  </Link>
                  <Link to="/recruiter/applications" className="text-sm text-slate-600 hover:text-indigo-600">
                    Заявки
                  </Link>
                </>
              )}
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Выйти
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Вход
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Регистрация
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
