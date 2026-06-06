import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { moderationApi } from '../../api'
import type { ModerationQueueItem, Vacancy } from '../../types'
import type { FreelanceTask } from '../../types/freelance'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'

type QueueTab = 'vacancies' | 'internships' | 'hackathons' | 'freelance'

const REJECT_REASONS = [
  { value: 'discrimination', label: 'Дискриминация' },
  { value: 'fraud', label: 'Мошенничество' },
  { value: 'incomplete', label: 'Неполное описание' },
  { value: 'spam', label: 'Спам' },
  { value: 'other', label: 'Другое' },
]

export function ModeratorQueue() {
  const { t } = useLocale()
  const [params, setParams] = useSearchParams()
  const tab = (params.get('type') as QueueTab) || 'vacancies'
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [hackathons, setHackathons] = useState<ModerationQueueItem[]>([])
  const [freelance, setFreelance] = useState<FreelanceTask[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [reviewing, setReviewing] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [rejectAction, setRejectAction] = useState<'reject' | 'needs_revision'>('reject')
  const [reason, setReason] = useState('discrimination')
  const [comment, setComment] = useState('')
  const [fraud, setFraud] = useState(false)

  const setTab = (next: QueueTab) => {
    if (next === 'vacancies') setParams({})
    else setParams({ type: next })
    setSelectedId(null)
  }

  const load = () => {
    setLoading(true)
    const req =
      tab === 'hackathons'
        ? moderationApi.getHackathonQueue()
        : tab === 'freelance'
          ? moderationApi.getFreelanceQueue()
          : tab === 'internships'
            ? moderationApi.getInternshipQueue()
            : moderationApi.getVacancyQueue()
    req
      .then(({ data }) => {
        if (tab === 'hackathons') setHackathons(data.items as ModerationQueueItem[])
        else if (tab === 'freelance') setFreelance(data.items as FreelanceTask[])
        else setVacancies(data.items as Vacancy[])
      })
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [tab])

  const selectedVacancy = vacancies.find((v) => v.id === selectedId)
  const selectedHack = hackathons.find((h) => h.id === selectedId)
  const selectedFreelance = freelance.find((f) => f.id === selectedId)

  const review = async (id: string, action: 'approve' | 'reject' | 'needs_revision', extra?: { reason?: string; comment?: string; fraud?: boolean }) => {
    setReviewing(true)
    try {
      if (tab === 'hackathons') await moderationApi.reviewHackathon(id, { action, ...extra })
      else if (tab === 'freelance') await moderationApi.reviewFreelance(id, { action, ...extra })
      else await moderationApi.reviewVacancy(id, { action, ...extra })
      toast.success(t('moderator.reviewed'))
      setRejectOpen(false)
      setSelectedId(null)
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setReviewing(false)
    }
  }

  const submitReject = () => {
    if (!selectedId) return
    review(selectedId, rejectAction, { reason, comment, fraud: rejectAction === 'reject' && fraud })
  }

  if (loading) return <PageLoading />

  const tabs: { id: QueueTab; label: string }[] = [
    { id: 'vacancies', label: t('moderator.vacancyQueue') },
    { id: 'internships', label: 'Стажировки' },
    { id: 'hackathons', label: t('moderator.hackathonQueue') },
    { id: 'freelance', label: t('moderator.freelanceQueue') },
  ]

  const listItems =
    tab === 'hackathons'
      ? hackathons.map((h) => ({ id: h.id, title: h.title || h.id, subtitle: h.description }))
      : tab === 'freelance'
        ? freelance.map((f) => ({ id: f.id, title: f.title, subtitle: `${f.budget_kzt} ₸` }))
        : vacancies.map((v) => ({ id: v.id, title: v.title, subtitle: v.company_name }))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('sidebar.moderationQueue')}</h1>
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <Button key={item.id} size="sm" variant={tab === item.id ? 'primary' : 'outline'} onClick={() => setTab(item.id)}>
            {item.label}
          </Button>
        ))}
      </div>

      {listItems.length === 0 ? (
        <EmptyState title={t('moderator.queueEmpty')} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <ul className="max-h-[70vh] space-y-2 overflow-y-auto">
            {listItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-lg border p-3 text-left ${selectedId === item.id ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white'}`}
                >
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.subtitle}</p>
                </button>
              </li>
            ))}
          </ul>

          <Card className="p-5">
            {!selectedId ? (
              <p className="text-slate-500">Выберите элемент из очереди</p>
            ) : tab === 'hackathons' && selectedHack ? (
              <>
                <h2 className="text-lg font-semibold">{selectedHack.title}</h2>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{selectedHack.description}</p>
              </>
            ) : tab === 'freelance' && selectedFreelance ? (
              <>
                <h2 className="text-lg font-semibold">{selectedFreelance.title}</h2>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{selectedFreelance.description}</p>
                <p className="mt-2 text-sm">Бюджет: {selectedFreelance.budget_kzt} ₸</p>
              </>
            ) : selectedVacancy ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold">{selectedVacancy.title}</h2>
                  {selectedVacancy.company_verified && <Badge variant="success">Верифицирован</Badge>}
                </div>
                <p className="text-sm text-slate-500">{selectedVacancy.company_name} · {selectedVacancy.location}</p>
                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{selectedVacancy.description}</p>
              </>
            ) : null}

            {selectedId && (
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" loading={reviewing} onClick={() => review(selectedId, 'approve')}>{t('moderator.approve')}</Button>
                <Button size="sm" variant="outline" onClick={() => { setRejectAction('needs_revision'); setRejectOpen(true) }}>{t('moderator.revision')}</Button>
                <Button size="sm" variant="outline" onClick={() => { setRejectAction('reject'); setRejectOpen(true) }}>{t('moderator.reject')}</Button>
              </div>
            )}
          </Card>
        </div>
      )}

      <Modal isOpen={rejectOpen} onClose={() => setRejectOpen(false)} title={rejectAction === 'reject' ? t('moderator.reject') : t('moderator.revision')}>
        <div className="space-y-4">
          <Select label="Причина" value={reason} onChange={(e) => setReason(e.target.value)} options={REJECT_REASONS} />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder={t('moderator.comment')}
          />
          {rejectAction === 'reject' && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={fraud} onChange={(e) => setFraud(e.target.checked)} />
              Подозрение на мошенничество (блокировка + эскалация админу)
            </label>
          )}
          <Button loading={reviewing} onClick={submitReject}>{t('moderator.reviewed')}</Button>
        </div>
      </Modal>
    </div>
  )
}
