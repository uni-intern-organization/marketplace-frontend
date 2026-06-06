import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { adminApi, type StaffTask } from '../../api/admin'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function AdminStaffTasks() {
  const { t } = useLocale()
  const [tasks, setTasks] = useState<StaffTask[]>([])
  const [loading, setLoading] = useState(true)
  const [resolving, setResolving] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    adminApi
      .listStaffTasks('open')
      .then(({ data }) => setTasks(data.tasks))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const resolve = async (id: string) => {
    const resolution = window.prompt(t('admin.taskResolution')) ?? ''
    if (!resolution) return
    setResolving(id)
    try {
      await adminApi.resolveStaffTask(id, resolution)
      toast.success(t('admin.taskResolved'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setResolving(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.staffTasksTitle')}</h1>
        <p className="text-sm text-slate-600">{t('admin.staffTasksHint')}</p>
        {tasks.length === 0 ? (
          <p className="text-slate-500">{t('admin.noStaffTasks')}</p>
        ) : (
          <ul className="space-y-4">
            {tasks.map((task) => (
              <li key={task.id}>
                <Card>
                  <p className="font-semibold">{task.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{task.description}</p>
                  {task.entity_type && (
                    <p className="mt-1 text-xs text-slate-500">{task.entity_type} · {task.entity_id}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      to={`/admin/users?staff_task_id=${task.id}`}
                      className="inline-flex items-center rounded border border-indigo-200 px-3 py-1.5 text-sm text-indigo-700 hover:bg-indigo-50"
                    >
                      Принять меры
                    </Link>
                    <Button size="sm" loading={resolving === task.id} onClick={() => resolve(task.id)}>
                      {t('admin.resolveTask')}
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RoleLayout>
  )
}
