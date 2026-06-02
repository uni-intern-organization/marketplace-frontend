import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { applicationsApi, portfolioApi } from '../../api'
import type { Application } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Chip } from '../../components/ui/Chip'
import { Avatar } from '../../components/ui/Avatar'
import { formatDateTime } from '../../utils/helpers'

const REJECT_REASONS = ['Нет подходящего опыта', 'Позиция закрыта', 'Выбран другой кандидат', 'Не указывать причину']

export function RecruiterApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<Application | null>(null)
  const [tab, setTab] = useState<'profile' | 'cover' | 'history'>('profile')
  const [portfolio, setPortfolio] = useState<unknown>(null)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [rejectReason, setRejectReason] = useState(REJECT_REASONS[0])
  const { t } = useLocale()

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await applicationsApi.list()
      setList(data)
      if (data[0] && !selected) selectApp(data[0])
    } catch { setList([]) }
    finally { setLoading(false) }
  }

  const selectApp = async (app: Application) => {
    setSelected(app)
    setTab('profile')
    if (app.status === 'pending') {
      try { await applicationsApi.updateStatus(app.id, 'viewed') } catch { /* ignore */ }
    }
    portfolioApi.get(app.student_id).then(({ data }) => setPortfolio(data)).catch(() => setPortfolio(null))
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, status: 'accepted' | 'rejected') => {
    try {
      await applicationsApi.updateStatus(id, status)
      toast.success('Статус обновлён')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
    }
  }

  if (loading) return <RoleLayout role="recruiter"><PageLoading /></RoleLayout>

  const filtered = statusFilter ? list.filter((a) => a.status === statusFilter) : list
  const statuses = ['', 'pending', 'viewed', 'accepted', 'rejected']

  return (
    <RoleLayout role="recruiter">
      <h1 className="mb-4 text-2xl font-bold">{t('applications.title')}</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <Chip key={s || 'all'} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
            {s || t('applications.allStatuses')}
          </Chip>
        ))}
      </div>
      {filtered.length === 0 ? (
        <EmptyState title={t('applications.noApplications')} description="" />
      ) : (
        <div className="flex min-h-[480px] gap-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white">
          <div className="w-[40%] overflow-y-auto border-r">
            {filtered.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => selectApp(app)}
                className={`w-full border-b p-4 text-left hover:bg-[var(--color-bg)] ${selected?.id === app.id ? 'bg-[var(--color-primary-light)]' : ''} ${app.status === 'pending' ? 'font-semibold' : ''}`}
              >
                <p className="text-sm">{app.student_email ?? app.student_id.slice(0, 8)}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{app.vacancy_title}</p>
                <Badge className="mt-1" variant={app.status === 'accepted' ? 'success' : app.status === 'rejected' ? 'danger' : 'info'}>{app.status}</Badge>
              </button>
            ))}
          </div>
          <div className="w-[60%] p-6">
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <Avatar name={selected.student_email} />
                    <div>
                      <h2 className="text-lg font-bold">{selected.student_email ?? 'Кандидат'}</h2>
                      <p className="text-sm text-[var(--color-text-muted)]">{formatDateTime(selected.created_at)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => setInviteOpen(true)}>Пригласить</Button>
                    <Button size="sm" variant="danger" onClick={() => setRejectOpen(true)}>Отклонить</Button>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  {(['profile', 'cover', 'history'] as const).map((tid) => (
                    <Chip key={tid} active={tab === tid} onClick={() => setTab(tid)}>
                      {tid === 'profile' ? 'Профиль' : tid === 'cover' ? 'Письмо' : 'История Steppy'}
                    </Chip>
                  ))}
                </div>
                <div className="mt-4 text-sm">
                  {tab === 'profile' && <pre className="whitespace-pre-wrap">{JSON.stringify(portfolio, null, 2) || 'Загрузка...'}</pre>}
                  {tab === 'cover' && <p>{selected.cover_letter || 'Кандидат не написал сопроводительного письма'}</p>}
                  {tab === 'history' && <p className="text-[var(--color-text-muted)]">Фриланс, хакатоны и отзывы на платформе</p>}
                </div>
              </>
            ) : (
              <p className="text-[var(--color-text-muted)]">Выберите отклик</p>
            )}
          </div>
        </div>
      )}

      <Modal isOpen={inviteOpen} onClose={() => setInviteOpen(false)} title="Пригласить на интервью">
        <p className="text-sm">Отправить приглашение кандидату {selected?.student_email}</p>
        <textarea rows={3} className="mt-2 w-full rounded border p-2 text-sm" placeholder="Дата, формат, ссылка..." />
        <Button className="mt-4" onClick={() => { setInviteOpen(false); toast.success('Приглашение отправлено') }}>Отправить</Button>
      </Modal>

      <Modal isOpen={rejectOpen} onClose={() => setRejectOpen(false)} title="Отклонить кандидата">
        {REJECT_REASONS.map((r) => (
          <label key={r} className="mt-2 flex items-center gap-2 text-sm">
            <input type="radio" name="reason" checked={rejectReason === r} onChange={() => setRejectReason(r)} /> {r}
          </label>
        ))}
        <Button variant="danger" className="mt-4" onClick={() => { selected && updateStatus(selected.id, 'rejected'); setRejectOpen(false) }}>Отправить отказ</Button>
      </Modal>
    </RoleLayout>
  )
}
