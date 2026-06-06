import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, billingApi } from '../../api'
import { ApiError } from '../../api/client'
import { showBillingUpsellToast } from '../../utils/billingToast'
import type { Vacancy } from '../../types'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { useLocale } from '../../contexts/LocaleContext'
import { formatDate, parseSkills } from '../../utils/helpers'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'

export function MyJobs() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)
  const [promotingId, setPromotingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const load = () => {
    vacanciesApi.getMine().then(({ data }) => setJobs(data)).catch(() => setJobs([])).finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      await vacanciesApi.delete(deleteId)
      toast.success(t('recruiter.jobDeleted'))
      setDeleteId(null)
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const handlePromote = async (id: string) => {
    setPromotingId(id)
    try {
      await billingApi.promoteVacancy(id)
      toast.success(t('billing.promoted'))
      load()
    } catch (e) {
      if (e instanceof ApiError && e.code) {
        showBillingUpsellToast(t, navigate, e)
      } else {
        toast.error(e instanceof Error ? e.message : t('common.noResults'))
      }
    } finally {
      setPromotingId(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">{t('recruiter.myJobs')}</h1>
        <Link to="/recruiter/jobs/new" className="w-fit">
          <Button>{t('recruiter.createJob')}</Button>
        </Link>
      </div>
      <div className="space-y-4">
        {jobs.length === 0 ? (
          <EmptyState
            title={t('recruiter.noJobs')}
            description={t('recruiter.createFirst')}
            action={
              <Link to="/recruiter/jobs/new">
                <Button>{t('recruiter.createJob')}</Button>
              </Link>
            }
          />
        ) : (
          jobs.map(job => (
            <Card key={job.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-800">{job.title || t('common.noResults')}</h3>
                    {job.is_featured && <Badge variant="warning">{t('billing.hotBadge')}</Badge>}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{job.description || '—'}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {parseSkills(job.required_skills).slice(0, 3).map(s => (
                      <Badge key={s} variant="info">{s}</Badge>
                    ))}
                    {job.location && <Badge>{job.location}</Badge>}
                    {job.employment_type && <Badge>{t(`employment.${job.employment_type}`)}</Badge>}
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{formatDate(job.created_at)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={promotingId === job.id || !!job.is_featured}
                    onClick={() => handlePromote(job.id)}
                  >
                    {job.is_featured ? t('billing.featuredActive') : t('billing.promoteDemo')}
                  </Button>
                  <Link to={`/recruiter/jobs/${job.id}/candidates`}>
                    <Button variant="outline" size="sm">{t('recruiter.candidates')}</Button>
                  </Link>
                  <Link to={`/recruiter/jobs/${job.id}/edit`}>
                    <Button variant="ghost" size="sm">{t('common.edit')}</Button>
                  </Link>
                  <Button variant="danger" size="sm" onClick={() => setDeleteId(job.id)}>
                    {t('common.delete')}
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
      <ConfirmDialog
        open={Boolean(deleteId)}
        title={t('common.delete')}
        description={t('recruiter.deleteConfirm')}
        confirmLabel={t('common.delete')}
        destructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
