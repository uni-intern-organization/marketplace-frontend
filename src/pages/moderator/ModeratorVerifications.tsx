import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { moderationApi, type RecruiterVerificationAdmin } from '../../api/moderation'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'

export function ModeratorVerifications() {
  const { t } = useLocale()
  const [list, setList] = useState<RecruiterVerificationAdmin[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [rejectId, setRejectId] = useState<string | null>(null)
  const [comment, setComment] = useState('')

  const load = () => {
    setLoading(true)
    moderationApi
      .listVerifications('pending')
      .then(({ data }) => setList(data.verifications))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const review = async (recruiterId: string, status: 'approved' | 'rejected', rejectComment?: string) => {
    setProcessing(recruiterId)
    try {
      await moderationApi.reviewVerification(recruiterId, status, rejectComment)
      toast.success(t('admin.verificationReviewed'))
      setRejectOpen(false)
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
      <h1 className="text-2xl font-bold text-slate-800">{t('moderator.verificationsTitle')}</h1>
      {list.length === 0 ? (
        <EmptyState title={t('admin.noVerifications')} />
      ) : (
        <ul className="space-y-4">
          {list.map((v) => (
            <Card key={v.id}>
              <CardHeader><CardTitle>ИНН/BIN: {v.bin}</CardTitle></CardHeader>
              <p className="text-sm text-slate-600">{t('admin.recruiterId')}: {v.recruiter_id}</p>
              {v.document_key && (
                <p className="mt-1 text-xs text-slate-500">Документ: {v.document_key}</p>
              )}
              <div className="mt-4 flex gap-2">
                <Button size="sm" loading={processing === v.recruiter_id} onClick={() => review(v.recruiter_id, 'approved')}>
                  {t('moderator.approve')}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setRejectId(v.recruiter_id)
                    setRejectOpen(true)
                  }}
                >
                  {t('moderator.reject')}
                </Button>
              </div>
            </Card>
          ))}
        </ul>
      )}

      <Modal isOpen={rejectOpen} onClose={() => setRejectOpen(false)} title={t('moderator.reject')}>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          placeholder="Комментарий для работодателя"
        />
        <Button className="mt-4" loading={!!processing} onClick={() => rejectId && review(rejectId, 'rejected', comment)}>
          {t('moderator.reject')}
        </Button>
      </Modal>
    </div>
  )
}
