import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { moderationApi, type DisputeDetail } from '../../api/moderation'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function ModeratorDisputeDetail() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [detail, setDetail] = useState<DisputeDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [resolution, setResolution] = useState('')
  const [favorStudent, setFavorStudent] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!id) return
    moderationApi
      .getDisputeDetail(id)
      .then(({ data }) => setDetail(data))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [id, t])

  const resolve = async () => {
    if (!id) return
    setSubmitting(true)
    try {
      await moderationApi.resolveDispute(id, resolution, favorStudent)
      toast.success(t('moderator.disputeResolved'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  const escalate = async () => {
    if (!id) return
    setSubmitting(true)
    try {
      await moderationApi.escalateDispute(id, resolution || t('moderator.escalateDefault'))
      toast.success(t('moderator.disputeEscalated'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />
  if (!detail) return <p className="text-slate-500">{t('common.noResults')}</p>

  return (
    <div className="space-y-6">
      <Link to="/moderator/disputes" className="text-sm text-indigo-600">← {t('moderator.disputesTitle')}</Link>
      <h1 className="text-2xl font-bold text-slate-800">{t('moderator.resolveDispute')}</h1>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Техническое задание</CardTitle></CardHeader>
          <p className="font-medium">{detail.task?.title}</p>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{detail.task?.description}</p>
          <p className="mt-2 text-sm">Бюджет: {detail.task?.budget_kzt} ₸</p>
        </Card>
        <Card>
          <CardHeader><CardTitle>Результат студента</CardTitle></CardHeader>
          {detail.submission ? (
            <>
              <p className="text-sm">{detail.submission.student_note || '—'}</p>
              {detail.submission.deliverable_key && (
                <p className="mt-2 text-xs text-slate-500">Файл: {detail.submission.deliverable_key}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-slate-500">Сабмит не найден</p>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>{t('moderator.resolution')}</CardTitle></CardHeader>
        <p className="mb-2 text-sm text-slate-600">Причина спора: {detail.dispute.reason}</p>
        <textarea
          value={resolution}
          onChange={(e) => setResolution(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          placeholder="Объяснение для обеих сторон. Рекомендуйте детализировать ТЗ."
        />
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={favorStudent} onChange={(e) => setFavorStudent(e.target.checked)} />
          {t('moderator.favorStudent')}
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button loading={submitting} onClick={resolve}>{t('moderator.submitResolution')}</Button>
          <Button variant="outline" loading={submitting} onClick={escalate}>{t('moderator.escalateToAdmin')}</Button>
        </div>
      </Card>
    </div>
  )
}
