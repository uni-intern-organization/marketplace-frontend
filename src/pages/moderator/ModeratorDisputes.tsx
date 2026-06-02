import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { freelanceApi, type FreelanceDispute } from '../../api'
import { moderationApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function ModeratorDisputes() {
  const { t } = useLocale()
  const [disputes, setDisputes] = useState<FreelanceDispute[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [resolution, setResolution] = useState('')
  const [favorStudent, setFavorStudent] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const load = () => {
    setLoading(true)
    freelanceApi
      .listDisputes()
      .then(({ data }) => setDisputes(data.disputes))
      .catch(() => setDisputes([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const resolve = async () => {
    if (!selectedId) return
    setSubmitting(true)
    try {
      await moderationApi.resolveDispute(selectedId, resolution, favorStudent)
      toast.success(t('moderator.disputeResolved'))
      setSelectedId(null)
      setResolution('')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="moderator">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('moderator.disputesTitle')}</h1>
        <p className="text-sm text-slate-600">{t('moderator.disputesHint')}</p>

        {disputes.length === 0 ? (
          <p className="text-slate-500">{t('moderator.noDisputes')}</p>
        ) : (
          <ul className="space-y-3">
            {disputes.map((d) => (
              <li key={d.id}>
                <Card className={selectedId === d.id ? 'ring-2 ring-indigo-400' : ''}>
                  <button type="button" className="w-full text-left" onClick={() => setSelectedId(d.id)}>
                    <p className="font-medium">{d.reason}</p>
                    <p className="text-xs text-slate-500">{d.status} · {new Date(d.created_at).toLocaleString()}</p>
                  </button>
                </Card>
              </li>
            ))}
          </ul>
        )}

        {selectedId && (
          <Card>
            <CardHeader><CardTitle>{t('moderator.resolveDispute')}</CardTitle></CardHeader>
            <div className="space-y-4">
              <Input label={t('moderator.disputeId')} value={selectedId} readOnly />
              <textarea
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder={t('moderator.resolution')}
              />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={favorStudent} onChange={(e) => setFavorStudent(e.target.checked)} />
                {t('moderator.favorStudent')}
              </label>
              <Button onClick={resolve} loading={submitting}>{t('moderator.submitResolution')}</Button>
            </div>
          </Card>
        )}
      </div>
    </RoleLayout>
  )
}
