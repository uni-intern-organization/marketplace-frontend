import { useEffect, useState } from 'react'
import { vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import { JobCard } from '../../components/cards/JobCard'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { EMPLOYMENT_TYPES } from '../../utils/constants'

const employmentOptions = [
  { value: '', label: 'Любой тип' },
  ...EMPLOYMENT_TYPES.map(t => ({ value: t, label: t })),
]

export function BrowseJobs() {
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)
  const [skills, setSkills] = useState('')
  const [location, setLocation] = useState('')
  const [employmentType, setEmploymentType] = useState('')

  useEffect(() => {
    let cancelled = false
    const params: Record<string, string | number> = {}
    if (skills) params.skills = skills
    if (location) params.location = location
    if (employmentType) params.employment_type = employmentType
    params.limit = 50
    vacanciesApi
      .list(params as import('../../types').VacancyFilters)
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [skills, location, employmentType])

  if (loading) return <PageLoading />

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Вакансии</h1>
      <div className="mt-6 flex flex-wrap gap-4 rounded-lg bg-white p-4 shadow-sm">
        <Input
          placeholder="Навыки (через запятую)"
          value={skills}
          onChange={e => setSkills(e.target.value)}
          className="max-w-xs"
        />
        <Input
          placeholder="Город"
          value={location}
          onChange={e => setLocation(e.target.value)}
          className="max-w-xs"
        />
        <Select
          options={employmentOptions}
          value={employmentType}
          onChange={e => setEmploymentType(e.target.value)}
          className="max-w-[180px]"
        />
      </div>
      <div className="mt-6 space-y-4">
        {jobs.length === 0 ? (
          <EmptyState title="Вакансий не найдено" description="Попробуйте изменить фильтры" />
        ) : (
          jobs.map(job => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </div>
  )
}
