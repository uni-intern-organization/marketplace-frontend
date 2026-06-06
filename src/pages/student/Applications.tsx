import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { applicationsApi } from '../../api'
import { moderationApi } from '../../api/moderation'
import type { Application } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { Chip } from '../../components/ui/Chip'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { formatDateTime } from '../../utils/helpers'
import { Button } from '../../components/ui/Button'
import { APPLICATION_STATUS_LABELS, APPLICATION_STATUSES } from '../../utils/constants'
import { ApplicationStatusTimeline } from '../../components/application/ApplicationStatusTimeline'
import toast from 'react-hot-toast'

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  new: 'warning',
  viewed: 'info',
  under_review: 'info',
  interview_invited: 'warning',
  interview_scheduled: 'success',
  awaiting_decision: 'info',
  offer_sent: 'warning',
  hired: 'success',
  completed: 'success',
  rejected: 'danger',
  rejected_after_interview: 'danger',
}

export function StudentApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [complaintAppId, setComplaintAppId] = useState<string | null>(null)
  const [complaintDetails, setComplaintDetails] = useState('')
  const [complaintSubmitting, setComplaintSubmitting] = useState(false)
  const { t } = useLocale()

  const load = () => applicationsApi.list().then(({ data }) => setList(data)).catch(() => setList([])).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const statuses = ['all', ...APPLICATION_STATUSES.filter((s) => s !== 'rejected_after_interview')]
  const statusLabel = (s: string) => (s === 'all' ? 'Все' : APPLICATION_STATUS_LABELS[s] ?? s)

  const submitComplaint = async () => {
    if (!complaintAppId) return
    setComplaintSubmitting(true)
    try {
      await moderationApi.createComplaint({
        target_type: 'application',
        target_id: complaintAppId,
        reason: 'Несправедливый отзыв рекрутера',
        details: complaintDetails,
      })
      toast.success('Жалоба отправлена модератору')
      setComplaintAppId(null)
      setComplaintDetails('')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Не удалось отправить жалобу')
    } finally {
      setComplaintSubmitting(false)
    }
  }
  const filtered = list.filter((app) => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return (app.vacancy_title?.toLowerCase().includes(q) || app.recruiter_company_name?.toLowerCase().includes(q))
    }
    return true
  })

  if (loading) return <RoleLayout role="student"><PageLoading /></RoleLayout>

  const updateStatus = async (id: string, data: Parameters<typeof applicationsApi.updateStatus>[1]) => {
    try {
      await applicationsApi.updateStatus(id, data)
      toast.success('Статус обновлён')
      await load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Не удалось обновить статус')
    }
  }

  return (
    <RoleLayout role="student">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[var(--color-heading)]">{t('applications.myApplications')}</h1>
        <Input placeholder="Поиск по вакансии или компании" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <Chip key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
              {statusLabel(s)}
            </Chip>
          ))}
        </div>
        {filtered.length === 0 ? (
          <EmptyState title={t('applications.noApplications')} description={t('dashboard.myApplicationsDesc')} action={<Link to="/student/jobs" className="text-[var(--color-primary)]">{t('home.findInternship')}</Link>} />
        ) : (
          <div className="space-y-3">
            {filtered.map((app) => (
              <div key={app.id} className={`application-row flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] border bg-white p-4 ${app.status.includes('rejected') ? 'opacity-60' : ''}`}>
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
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {app.status === 'interview_invited' && app.proposed_slots?.map((slot) => (
                    <Button key={slot} size="sm" variant="outline" onClick={() => updateStatus(app.id, { status: 'interview_scheduled', interview_scheduled_at: slot })}>
                      Подтвердить {formatDateTime(slot)}
                    </Button>
                  ))}
                  {app.status === 'offer_sent' && <Button size="sm" onClick={() => updateStatus(app.id, 'hired')}>Принять оффер</Button>}
                  {['interview_invited', 'interview_scheduled', 'awaiting_decision', 'offer_sent', 'hired'].includes(app.status) && <Link to={`/messages?user=${app.recruiter_id}&context=application`} className="text-sm font-medium text-[var(--color-primary)]">Чат</Link>}
                  {app.status === 'completed' && (
                    <Button size="sm" variant="outline" onClick={() => setComplaintAppId(app.id)}>Пожаловаться</Button>
                  )}
                  <Badge variant={statusVariant[app.status] ?? 'default'}>{APPLICATION_STATUS_LABELS[app.status] ?? app.status}</Badge>
                </div>
                <div className="mt-3 w-full border-t pt-3">
                  <ApplicationStatusTimeline status={app.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={!!complaintAppId} onClose={() => setComplaintAppId(null)} title="Жалоба на отзыв рекрутера">
        <textarea
          value={complaintDetails}
          onChange={(e) => setComplaintDetails(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          placeholder="Опишите, почему отзыв несправедлив или содержит ложную информацию"
        />
        <Button className="mt-4" loading={complaintSubmitting} onClick={submitComplaint}>Отправить</Button>
      </Modal>
    </RoleLayout>
  )
}
