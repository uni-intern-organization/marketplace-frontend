import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { freelanceApi } from '../../api'
import type { FreelanceTask } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'

export function RecruiterFreelance() {
  const { t } = useLocale()
  const [tasks, setTasks] = useState<FreelanceTask[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    freelanceApi
      .listMine()
      .then(({ data }) => setTasks(data))
      .finally(() => setLoading(false))
  }, [])

  const complete = async (id: string) => {
    await freelanceApi.complete(id)
    const { data } = await freelanceApi.listMine()
    setTasks(data)
  }

  if (loading) return <PageLoading />

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('freelance.myTasks')}</h1>
        <Link to="/recruiter/freelance/new"><Button>{t('freelance.postTask')}</Button></Link>
      </div>
      <ul className="mt-6 space-y-3">
        {tasks.map((task) => (
          <li key={task.id} className="rounded border p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{task.title}</p>
              <p className="text-sm text-slate-500">{task.status} · {task.budget_kzt} ₸</p>
            </div>
            {task.status === 'submitted' && (
              <Button onClick={() => complete(task.id)}>{t('freelance.complete')}</Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
