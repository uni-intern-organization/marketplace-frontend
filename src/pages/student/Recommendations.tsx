import { useEffect, useState } from 'react'
import { matchingApi } from '../../api'
import type { VacancyWithScore } from '../../types'
import { JobCard } from '../../components/cards/JobCard'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'

export function Recommendations() {
  const [jobs, setJobs] = useState<VacancyWithScore[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    matchingApi
      .getRecommendations()
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  if (loading) return <PageLoading />

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Рекомендованные вакансии</h1>
      <p className="mt-1 text-slate-600">Подобраны по вашему профилю и навыкам</p>
      <div className="mt-6 space-y-4">
        {jobs.length === 0 ? (
          <EmptyState
            title="Нет рекомендаций"
            description="Заполните профиль и навыки, чтобы получать подборку вакансий"
          />
        ) : (
          jobs.map(job => <JobCard key={job.id} job={job} showMatch />)
        )}
      </div>
    </div>
  )
}
