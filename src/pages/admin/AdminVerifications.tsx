import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { adminApi, type RecruiterVerificationAdmin } from '../../api/admin'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function AdminVerifications() {
  const { t } = useLocale()
  const [list, setList] = useState<RecruiterVerificationAdmin[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    adminApi
      .listVerifications('pending')
      .then(({ data }) => setList(data.verifications))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const review = async (recruiterId: string, status: 'approved' | 'rejected') => {
    setProcessing(recruiterId)
    try {
      await adminApi.reviewVerification(recruiterId, status)
      toast.success(t('admin.verificationReviewed'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setProcessing(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.verificationsTitle')}</h1>
        {list.length === 0 ? (
          <p className="text-slate-500">{t('admin.noVerifications')}</p>
        ) : (
          <ul className="space-y-4">
            {list.map((v) => (
              <Card key={v.id}>
                <CardHeader><CardTitle>BIN: {v.bin}</CardTitle></CardHeader>
                <p className="text-sm text-slate-600">{t('admin.recruiterId')}: {v.recruiter_id}</p>
                <p className="text-sm text-slate-500">{v.status}</p>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" loading={processing === v.recruiter_id} onClick={() => review(v.recruiter_id, 'approved')}>
                    {t('admin.approve')}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => review(v.recruiter_id, 'rejected')}>
                    {t('admin.reject')}
                  </Button>
                </div>
              </Card>
            ))}
          </ul>
        )}
      </div>
    </RoleLayout>
  )
}
