import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/Button'

export function HomePage() {
  const { isAuthenticated, role } = useAuth()

  return (
    <div className="py-12 text-center">
      <h1 className="text-4xl font-bold text-slate-800">Платформа стажировок</h1>
      <p className="mt-4 text-lg text-slate-600">
        Связываем студентов с компаниями. Найдите стажировку или талантливых кандидатов.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        {isAuthenticated ? (
          <Link to={role === 'student' ? '/student' : role === 'recruiter' ? '/recruiter' : '/'}>
            <Button>Перейти в кабинет</Button>
          </Link>
        ) : (
          <>
            <Link to="/login">
              <Button variant="outline">Вход</Button>
            </Link>
            <Link to="/register">
              <Button>Регистрация</Button>
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
