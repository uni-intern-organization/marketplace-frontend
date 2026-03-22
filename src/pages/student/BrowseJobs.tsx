import { useEffect, useState } from 'react'
import { vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { JobCard } from '../../components/cards/JobCard'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { EMPLOYMENT_TYPES, CITIES_KZ } from '../../utils/constants'

export function BrowseJobs() {
  const { t } = useLocale()
  const cityOptions = [
    { value: '', label: t('common.anyCity') },
    ...CITIES_KZ.map(c => ({ value: c, label: c })),
  ]
  const employmentOptions = [
    { value: '', label: t('employment.anyType') },
    ...EMPLOYMENT_TYPES.map(emp => ({ value: emp, label: t(`employment.${emp}`) })),
  ]
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [skills, setSkills] = useState('')
  const [location, setLocation] = useState('')
  const [employmentType, setEmploymentType] = useState('')

  useEffect(() => {
    let cancelled = false
    const params: import('../../types').VacancyFilters = { limit: 50 }
    if (searchQuery.trim()) params.q = searchQuery.trim()
    if (skills) params.skills = skills
    if (location) params.location = location
    if (employmentType) params.employment_type = employmentType
    vacanciesApi
      .list(params)
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [searchQuery, skills, location, employmentType])

  if (loading) return <PageLoading />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{t('jobs.vacancies')}</h1>
        <p className="mt-2 text-slate-600">{t('common.changeFilters')}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50 p-6 shadow-sm">
        <Input
          placeholder={t('jobs.searchPlaceholder')}
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full"
        />

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input
            placeholder={t('common.skillsPlaceholder')}
            value={skills}
            onChange={e => setSkills(e.target.value)}
          />
          <Select
            options={cityOptions}
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
          <Select
            options={employmentOptions}
            value={employmentType}
            onChange={e => setEmploymentType(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        {jobs.length === 0 ? (
          <EmptyState title={t('jobs.noVacancies')} description={t('common.changeFilters')} />
        ) : (
          <>
            <p className="text-sm text-slate-600">
              Найдено <span className="font-semibold text-slate-900">{jobs.length}</span> вакансий
            </p>
            <div className="space-y-4">
              {jobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
