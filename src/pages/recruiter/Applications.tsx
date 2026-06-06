import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { applicationsApi, portfolioApi } from '../../api'
import type { Application, ApplicationStatus, UpdateApplicationRequest } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { Chip } from '../../components/ui/Chip'
import { Avatar } from '../../components/ui/Avatar'
import { formatDateTime } from '../../utils/helpers'
import { Input, TextArea } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { APPLICATION_STATUS_LABELS } from '../../utils/constants'
import { ApplicationStatusTimeline } from '../../components/application/ApplicationStatusTimeline'

const REJECT_REASONS = ['Нет подходящего опыта', 'Позиция закрыта', 'Выбран другой кандидат', 'Не указывать причину']

function PortfolioSummary({ value }: { value: unknown }) {
  if (!value || typeof value !== 'object') return <p className="text-[var(--color-text-muted)]">Портфолио пока не заполнено</p>
  const rows = Object.entries(value as Record<string, unknown>)
    .filter(([, item]) => item !== null && item !== '' && item !== undefined)
    .slice(0, 8)
  return (
    <dl className="portfolio-summary">
      {rows.map(([key, item]) => (
        <div key={key}><dt>{key.replaceAll('_', ' ')}</dt><dd>{typeof item === 'object' ? JSON.stringify(item) : String(item)}</dd></div>
      ))}
    </dl>
  )
}

export function RecruiterApplications() {
  const [list, setList] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<Application | null>(null)
  const [tab, setTab] = useState<'profile' | 'cover' | 'history'>('profile')
  const [portfolio, setPortfolio] = useState<unknown>(null)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [offerOpen, setOfferOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [rejectReason, setRejectReason] = useState(REJECT_REASONS[0])
  const [interviewFormat, setInterviewFormat] = useState<'online' | 'offline'>('online')
  const [interviewMessage, setInterviewMessage] = useState('')
  const [interviewSlots, setInterviewSlots] = useState([''])
  const [offerStartDate, setOfferStartDate] = useState('')
  const [offerTerms, setOfferTerms] = useState('')
  const [offerDuration, setOfferDuration] = useState('')
  const [reviewRating, setReviewRating] = useState('5')
  const [reviewComment, setReviewComment] = useState('')
  const [updating, setUpdating] = useState(false)
  const { t } = useLocale()
  const navigate = useNavigate()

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
    if (app.status === 'new') {
      try { await applicationsApi.updateStatus(app.id, 'viewed') } catch { /* ignore */ }
    }
    portfolioApi.get(app.student_id).then(({ data }) => setPortfolio(data)).catch(() => setPortfolio(null))
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, update: ApplicationStatus | UpdateApplicationRequest) => {
    setUpdating(true)
    try {
      await applicationsApi.updateStatus(id, update)
      toast.success('Статус обновлён')
      await load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
    } finally {
      setUpdating(false)
    }
  }

  const inviteToInterview = async () => {
    if (!selected) return
    const proposedSlots = interviewSlots.filter(Boolean).map((slot) => new Date(slot).toISOString())
    if (proposedSlots.length === 0) {
      toast.error('Укажите хотя бы один вариант времени')
      return
    }
    await updateStatus(selected.id, {
      status: 'interview_invited',
      interview_format: interviewFormat,
      interview_message: interviewMessage,
      proposed_slots: proposedSlots,
    })
    setInviteOpen(false)
  }

  const sendOffer = async () => {
    if (!selected || !offerStartDate || !offerTerms.trim()) return
    await updateStatus(selected.id, {
      status: 'offer_sent',
      offer_start_date: offerStartDate,
      offer_terms: offerTerms.trim(),
      offer_duration: offerDuration,
    })
    setOfferOpen(false)
  }

  const sendReview = async () => {
    if (!selected) return
    setUpdating(true)
    try {
      await applicationsApi.createReview(selected.id, Number(reviewRating), reviewComment.trim())
      toast.success('Отзыв опубликован в профиле студента')
      setReviewOpen(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Не удалось оставить отзыв')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return <PageLoading />

  const filtered = statusFilter ? list.filter((a) => a.status === statusFilter) : list
  const statuses = ['', 'new', 'viewed', 'under_review', 'interview_invited', 'interview_scheduled', 'awaiting_decision', 'offer_sent', 'hired', 'completed', 'rejected', 'rejected_after_interview']

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{t('applications.title')}</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <Chip key={s || 'all'} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
            {s ? (APPLICATION_STATUS_LABELS[s] ?? s) : t('applications.allStatuses')}
          </Chip>
        ))}
      </div>
      {filtered.length === 0 ? (
        <EmptyState title={t('applications.noApplications')} description="" />
      ) : (
        <div className="application-master-detail flex min-h-[480px] gap-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white">
          <div className="application-master w-[40%] overflow-y-auto border-r">
            {filtered.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => selectApp(app)}
                className={`w-full border-b p-4 text-left hover:bg-[var(--color-bg)] ${selected?.id === app.id ? 'bg-[var(--color-primary-light)]' : ''} ${app.status === 'new' ? 'font-semibold' : ''}`}
              >
                <p className="text-sm">{app.student_full_name ?? app.student_email ?? app.student_id.slice(0, 8)}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{app.vacancy_title}</p>
                <Badge className="mt-1" variant={['hired', 'completed'].includes(app.status) ? 'success' : app.status.includes('rejected') ? 'danger' : 'info'}>{APPLICATION_STATUS_LABELS[app.status] ?? app.status}</Badge>
              </button>
            ))}
          </div>
          <div className="application-detail w-[60%] p-6">
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <Avatar name={selected.student_full_name ?? selected.student_email} />
                    <div>
                      <h2 className="text-lg font-bold">{selected.student_full_name ?? selected.student_email ?? 'Кандидат'}</h2>
                      <p className="text-sm text-[var(--color-text-muted)]">{formatDateTime(selected.created_at)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {['new', 'viewed'].includes(selected.status) && <Button size="sm" variant="outline" loading={updating} onClick={() => updateStatus(selected.id, 'under_review')}>На рассмотрение</Button>}
                    {['new', 'viewed', 'under_review', 'interview_invited'].includes(selected.status) && <Button size="sm" onClick={() => setInviteOpen(true)}>Пригласить</Button>}
                    {selected.status === 'interview_scheduled' && <Button size="sm" onClick={() => setOfferOpen(true)}>Отправить оффер</Button>}
                    {selected.status === 'interview_scheduled' && <Button size="sm" variant="outline" loading={updating} onClick={() => updateStatus(selected.id, 'awaiting_decision')}>Ожидание решения</Button>}
                    {selected.status === 'awaiting_decision' && <Button size="sm" onClick={() => setOfferOpen(true)}>Отправить оффер</Button>}
                    {selected.status === 'hired' && <Button size="sm" loading={updating} onClick={() => updateStatus(selected.id, 'completed')}>Завершить стажировку</Button>}
                    {selected.status === 'completed' && <Button size="sm" onClick={() => setReviewOpen(true)}>Оставить отзыв</Button>}
                    <Button size="sm" variant="outline" onClick={() => navigate(`/messages?user=${selected.student_id}&context=application`)}>Чат</Button>
                    {!['hired', 'completed', 'rejected', 'rejected_after_interview'].includes(selected.status) && <Button size="sm" variant="danger" onClick={() => setRejectOpen(true)}>Отклонить</Button>}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  {(['profile', 'cover', 'history'] as const).map((tid) => (
                    <Chip key={tid} active={tab === tid} onClick={() => setTab(tid)}>
                      {tid === 'profile' ? 'Профиль' : tid === 'cover' ? 'Письмо' : 'История Steppy'}
                    </Chip>
                  ))}
                </div>
                <div className="mt-4">
                  <ApplicationStatusTimeline status={selected.status} />
                </div>
                <div className="mt-4 text-sm">
                  {selected.interview_scheduled_at && <p className="mb-3 rounded bg-indigo-50 p-3">Собеседование: {formatDateTime(selected.interview_scheduled_at)} · {selected.interview_format}</p>}
                  {selected.offer_terms && <p className="mb-3 rounded bg-emerald-50 p-3">Оффер с {selected.offer_start_date}: {selected.offer_terms} {selected.offer_duration && `· ${selected.offer_duration}`}</p>}
                  {tab === 'profile' && <PortfolioSummary value={portfolio} />}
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
        <div className="space-y-3">
          <Select label="Формат" value={interviewFormat} onChange={(e) => setInterviewFormat(e.target.value as 'online' | 'offline')} options={[{ value: 'online', label: 'Онлайн' }, { value: 'offline', label: 'Офлайн' }]} />
          <TextArea label="Сообщение кандидату" rows={3} value={interviewMessage} onChange={(e) => setInterviewMessage(e.target.value)} placeholder="Как подготовиться и где пройдёт встреча" />
          {interviewSlots.map((slot, index) => <Input key={index} type="datetime-local" label={`Вариант времени ${index + 1}`} value={slot} onChange={(e) => setInterviewSlots((current) => current.map((value, i) => i === index ? e.target.value : value))} />)}
          {interviewSlots.length < 3 && <Button variant="outline" onClick={() => setInterviewSlots((current) => [...current, ''])}>Добавить вариант</Button>}
          <Button loading={updating} disabled={!interviewSlots.some(Boolean)} onClick={inviteToInterview}>Отправить приглашение</Button>
        </div>
      </Modal>

      <Modal isOpen={rejectOpen} onClose={() => setRejectOpen(false)} title="Отклонить кандидата">
        {REJECT_REASONS.map((r) => (
          <label key={r} className="mt-2 flex items-center gap-2 text-sm">
            <input type="radio" name="reason" checked={rejectReason === r} onChange={() => setRejectReason(r)} /> {r}
          </label>
        ))}
        <Button variant="danger" loading={updating} className="mt-4" onClick={() => {
          if (selected) updateStatus(selected.id, { status: ['interview_scheduled', 'awaiting_decision', 'offer_sent'].includes(selected.status) ? 'rejected_after_interview' : 'rejected', decision_reason: rejectReason })
          setRejectOpen(false)
        }}>Отправить отказ</Button>
      </Modal>

      <Modal isOpen={offerOpen} onClose={() => setOfferOpen(false)} title="Официальное предложение">
        <div className="space-y-3">
          <Input type="date" label="Дата выхода" value={offerStartDate} onChange={(e) => setOfferStartDate(e.target.value)} />
          <Input label="Продолжительность" value={offerDuration} onChange={(e) => setOfferDuration(e.target.value)} placeholder="Например, 3 месяца" />
          <TextArea label="Условия стажировки" rows={4} value={offerTerms} onChange={(e) => setOfferTerms(e.target.value)} />
          <Button loading={updating} disabled={!offerStartDate || !offerTerms.trim()} onClick={sendOffer}>Отправить оффер</Button>
        </div>
      </Modal>

      <Modal isOpen={reviewOpen} onClose={() => setReviewOpen(false)} title="Отзыв о студенте">
        <div className="space-y-3">
          <Select label="Оценка" value={reviewRating} onChange={(e) => setReviewRating(e.target.value)} options={[1, 2, 3, 4, 5].map((value) => ({ value: String(value), label: `${value} из 5` }))} />
          <TextArea label="Комментарий" rows={4} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Сильные стороны и рекомендации студенту" />
          <Button loading={updating} onClick={sendReview}>Опубликовать отзыв</Button>
        </div>
      </Modal>
    </>
  )
}
