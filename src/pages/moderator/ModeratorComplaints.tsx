import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { moderationApi, type ComplaintContext, type UserComplaint } from '../../api/moderation'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { ApplicationStatusTimeline } from '../../components/application/ApplicationStatusTimeline'

export function ModeratorComplaints() {
  const { t } = useLocale()
  const [complaints, setComplaints] = useState<UserComplaint[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)
  const [context, setContext] = useState<ComplaintContext | null>(null)
  const [contextOpen, setContextOpen] = useState(false)
  const [resolution, setResolution] = useState('')

  const load = () => {
    setLoading(true)
    moderationApi
      .listComplaints('open')
      .then(({ data }) => setComplaints(data.complaints))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const openContext = async (id: string) => {
    try {
      const { data } = await moderationApi.getComplaintContext(id)
      setContext(data)
      setContextOpen(true)
    } catch {
      toast.error(t('common.noResults'))
    }
  }

  const act = async (id: string, action: 'upheld' | 'dismiss' | 'escalate' | 'warn_recruiter') => {
    setProcessing(id)
    try {
      await moderationApi.patchComplaint(id, action, resolution)
      toast.success(t('moderator.reviewed'))
      setContextOpen(false)
      setResolution('')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setProcessing(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('moderator.complaintsTitle')}</h1>
      {complaints.length === 0 ? (
        <EmptyState title={t('moderator.noComplaints')} />
      ) : (
        <ul className="space-y-4">
          {complaints.map((c) => (
            <li key={c.id}>
              <Card>
                <p className="font-semibold">{c.reason}</p>
                <p className="text-sm text-slate-600">{c.target_type} · {c.target_id}</p>
                {c.details && <p className="mt-2 text-sm text-slate-500">{c.details}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => openContext(c.id)}>Контекст</Button>
                  <Button size="sm" loading={processing === c.id} onClick={() => act(c.id, 'warn_recruiter')}>
                    Предупреждение рекрутеру
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => act(c.id, 'dismiss')}>{t('moderator.complaintDismiss')}</Button>
                  <Button size="sm" variant="outline" onClick={() => act(c.id, 'escalate')}>{t('moderator.complaintEscalate')}</Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Modal isOpen={contextOpen} onClose={() => setContextOpen(false)} title="Контекст жалобы">
        {context && (
          <div className="space-y-4 text-sm">
            {context.review && (
              <div>
                <p className="font-medium">Отзыв рекрутера</p>
                <p className="text-slate-600">{context.review.comment}</p>
                <p className="text-xs text-slate-400">Оценка: {context.review.rating}/5</p>
              </div>
            )}
            {context.application && (
              <div>
                <p className="mb-2 font-medium">Статус отклика</p>
                <ApplicationStatusTimeline status={context.application.status} />
              </div>
            )}
            {context.messages && context.messages.length > 0 && (
              <div>
                <p className="mb-2 font-medium">Переписка</p>
                <ul className="max-h-48 space-y-2 overflow-y-auto rounded border p-2">
                  {context.messages.map((m) => (
                    <li key={m.id} className="text-slate-600">
                      <span className="text-xs text-slate-400">{new Date(m.created_at).toLocaleString()}</span>
                      <p>{m.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <textarea
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
              placeholder={t('moderator.comment')}
            />
            {context.complaint && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => act(context.complaint.id, 'warn_recruiter')}>Предупреждение</Button>
                <Button size="sm" variant="outline" onClick={() => act(context.complaint.id, 'dismiss')}>{t('moderator.complaintDismiss')}</Button>
                <Button size="sm" variant="outline" onClick={() => act(context.complaint.id, 'escalate')}>{t('moderator.complaintEscalate')}</Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
