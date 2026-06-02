import { useEffect, useState } from 'react'
import { matchingApi } from '../../api'
import type { VacancyWithScore } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { JobCard } from '../../components/cards/JobCard'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'

export function Recommendations() {
  const { t } = useLocale()
  const [jobs, setJobs] = useState<VacancyWithScore[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    matchingApi
      .getRecommendationsVacanciesOnly()
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="student">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{t('recommendations.title')}</h1>
        <p className="mt-1 text-slate-600">{t('recommendations.subtitle')}</p>
        <div className="mt-6 space-y-4">
          {jobs.length === 0 ? (
            <EmptyState
              title={t('recommendations.noRecommendations')}
              description={t('recommendations.noRecommendationsDesc')}
            />
          ) : (
            jobs.map(job => <JobCard key={job.id} job={job} showMatch />)
          )}
        </div>
      </div>
    </RoleLayout>
  )
}
