import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

export function RecruiterDashboard() {
  const { profile } = useAuth()
  const name = profile && 'company_name' in profile ? profile.company_name : null

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        {name ? name : 'Личный кабинет рекрутера'}
      </h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Мои вакансии</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Создание и управление вакансиями</p>
          <Link to="/recruiter/jobs" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Перейти</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Заявки</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Просмотр и управление откликами</p>
          <Link to="/recruiter/applications" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Перейти</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Профиль компании</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Название, контакты, логотип</p>
          <Link to="/recruiter/profile" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Редактировать</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
