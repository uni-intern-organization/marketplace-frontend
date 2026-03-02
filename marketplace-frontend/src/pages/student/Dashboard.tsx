import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

export function StudentDashboard() {
  const { profile } = useAuth()
  const name = profile && 'full_name' in profile ? profile.full_name : null

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        {name ? `Привет, ${name}` : 'Личный кабинет студента'}
      </h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Рекомендации</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Вакансии, подобранные под ваш профиль</p>
          <Link to="/student/recommendations" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Смотреть</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Все вакансии</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Поиск и фильтрация стажировок</p>
          <Link to="/student/jobs" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Перейти</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Мои заявки</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Отслеживание статусов откликов</p>
          <Link to="/student/applications" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Перейти</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Приглашения</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Приглашения от работодателей</p>
          <Link to="/student/invitations" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Перейти</Button>
          </Link>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Профиль</CardTitle>
          </CardHeader>
          <p className="text-sm text-slate-600">Резюме, навыки, контакты</p>
          <Link to="/student/profile" className="mt-4 inline-block">
            <Button variant="outline" size="sm">Редактировать</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
