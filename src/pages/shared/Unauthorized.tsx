import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'

export function Unauthorized() {
  return (
    <div className="editorial-empty-page flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold text-slate-800">Доступ запрещён</h1>
      <p className="mt-2 text-slate-600">Войдите или зарегистрируйтесь</p>
      <div className="mt-6 flex gap-4">
        <Link to="/login">
          <Button>Вход</Button>
        </Link>
        <Link to="/register">
          <Button variant="outline">Регистрация</Button>
        </Link>
      </div>
    </div>
  )
}
