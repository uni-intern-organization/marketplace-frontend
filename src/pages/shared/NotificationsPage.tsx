import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { notificationsApi } from '../../api'
import type { Notification } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { useAuth } from '../../contexts/AuthContext'
import { PageLoading } from '../../components/ui/Loading'
import { Chip } from '../../components/ui/Chip'
import { formatDateTime } from '../../utils/helpers'

export function NotificationsPage() {
  const { role } = useAuth()
  const { t } = useLocale()
  const [list, setList] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  const load = () => {
    notificationsApi.list().then(({ data }) => setList(data.notifications)).catch(() => setList([])).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const markAll = async () => {
    const ids = list.filter((n) => !n.read_at).map((n) => n.id)
    if (!ids.length) return
    await notificationsApi.markRead(ids)
    load()
  }

  const filtered = filter === 'all' ? list : list.filter((n) => n.type === filter)
  const layoutRole = role === 'student' || role === 'recruiter' ? role : 'admin'

  if (loading) {
    return role === 'student' || role === 'recruiter' ? <RoleLayout role={layoutRole}><PageLoading /></RoleLayout> : <PageLoading />
  }

  const content = (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">{t('notifications.title')}</h1>
        <button type="button" className="text-sm text-[var(--color-primary)]" onClick={markAll}>{t('notifications.markRead')}</button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip active={filter === 'all'} onClick={() => setFilter('all')}>{t('common.all') || 'Все'}</Chip>
        <Chip active={filter === 'application'} onClick={() => setFilter('application')}>{t('nav.applications')}</Chip>
        <Chip active={filter === 'message'} onClick={() => setFilter('message')}>{t('sidebar.messages')}</Chip>
      </div>
      <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] bg-white shadow-sm">
        {filtered.length === 0 ? (
          <p className="p-6 text-sm text-[var(--color-text-muted)]">{t('notifications.empty')}</p>
        ) : filtered.map((n) => (
          <div key={n.id} className={`p-4 ${n.read_at ? '' : 'bg-blue-50/50'}`}>
            <p className="font-medium text-[var(--color-heading)]">{n.title}</p>
            <p className="text-sm text-[var(--color-text)]">{n.body}</p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">{formatDateTime(n.created_at)}</p>
          </div>
        ))}
      </div>
      <Link to="/settings/notifications" className="text-sm text-[var(--color-primary)]">{t('notifications.settings')}</Link>
    </div>
  )

  if (role === 'student' || role === 'recruiter') {
    return <RoleLayout role={role}>{content}</RoleLayout>
  }
  return content
}
