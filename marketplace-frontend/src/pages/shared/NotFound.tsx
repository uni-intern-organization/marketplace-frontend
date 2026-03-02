import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'

export function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-slate-800">404</h1>
      <p className="mt-2 text-slate-600">Страница не найдена</p>
      <Link to="/" className="mt-6">
        <Button>На главную</Button>
      </Link>
    </div>
  )
}
