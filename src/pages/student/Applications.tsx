import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { applicationsApi } from '../../api'
import type { Application } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { Chip } from '../../components/ui/Chip'
import { Input } from '../../components/ui/Input'
import { formatDateTime } from '../../utils/helpers'

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'warning',
  viewed: 'info',
  accepted: 'success',
  rejected: 'danger',
  invited: 'success',
}

export function StudentApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const { t } = useLocale()

  useEffect(() => {
    applicationsApi.list().then(({ data }) => setList(data)).catch(() => setList([])).finally(() => setLoading(false))
  }, [])

  const statuses = ['all', 'pending', 'viewed', 'accepted', 'rejected']
  const filtered = list.filter((app) => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return (app.vacancy_title?.toLowerCase().includes(q) || app.recruiter_company_name?.toLowerCase().includes(q))
    }
    return true
  })

  if (loading) return <RoleLayout role="student"><PageLoading /></RoleLayout>

  return (
    <RoleLayout role="student">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">{t('applications.myApplications')}</h1>
        <Input placeholder="Поиск по вакансии или компании" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <Chip key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
              {s === 'all' ? 'Все' : s}
            </Chip>
          ))}
        </div>
        {filtered.length === 0 ? (
          <EmptyState title={t('applications.noApplications')} description={t('dashboard.myApplicationsDesc')} action={<Link to="/student/jobs" className="text-[var(--color-primary)]">{t('home.findInternship')}</Link>} />
        ) : (
          <div className="space-y-3">
            {filtered.map((app) => (
              <div key={app.id} className={`flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] border bg-white p-4 ${app.status === 'rejected' ? 'opacity-60' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-light)] font-bold text-[var(--color-primary)]">
                    {app.recruiter_company_name?.[0] ?? '?'}
                  </div>
                  <div>
                    <Link to={`/jobs/${app.vacancy_id}`} className="font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)]">{app.vacancy_title}</Link>
                    <p className="text-sm text-[var(--color-text-muted)]">{app.recruiter_company_name}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{formatDateTime(app.created_at)}</p>
                  </div>
                </div>
                <Badge variant={statusVariant[app.status] ?? 'default'}>{app.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </RoleLayout>
  )
}
