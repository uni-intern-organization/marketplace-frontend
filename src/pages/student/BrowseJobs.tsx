import { useEffect, useState, useMemo, useRef } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { VacancyCard } from '../../components/vacancy/VacancyCard'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { Chip } from '../../components/ui/Chip'
import { Button } from '../../components/ui/Button'
import { EMPLOYMENT_TYPES, CITIES_KZ, PAGE_SIZE } from '../../utils/constants'
import { CatalogPageHeader } from '../../components/banners/CatalogPageHeader'

const SKILL_OPTIONS = ['JavaScript', 'TypeScript', 'React', 'Go', 'Python', 'Java', 'SQL', 'Docker']

export function BrowseJobs() {
  const { t } = useLocale()
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const inStudentCabinet = pathname.startsWith('/student')
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [mobileFilters, setMobileFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [infinite, setInfinite] = useState(true)

  const searchQuery = searchParams.get('q') ?? ''
  const locationFilter = searchParams.get('location') ?? ''
  const employmentType = searchParams.get('employment_type') ?? ''
  const salaryMin = searchParams.get('salary_min') ?? ''
  const skillsParam = searchParams.get('skills') ?? ''

  const selectedSkills = useMemo(
    () => (skillsParam ? skillsParam.split(',').filter(Boolean) : []),
    [skillsParam],
  )
  const activeFilterCount = [searchQuery, locationFilter, employmentType, salaryMin, skillsParam].filter(Boolean).length
  const canLoadMore = jobs.length >= page * PAGE_SIZE

  const [localQuery, setLocalQuery] = useState(searchQuery)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setLocalQuery(searchQuery)
  }, [searchQuery])

  const updateParam = (key: string, value: string, resetPage = true) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
    if (resetPage) setPage(1)
  }

  const onSearchInput = (value: string) => {
    setLocalQuery(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => updateParam('q', value.trim()), 400)
  }

  useEffect(() => () => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    const params: import('../../types').VacancyFilters = {
      limit: infinite ? page * PAGE_SIZE : PAGE_SIZE,
      offset: infinite ? 0 : (page - 1) * PAGE_SIZE,
    }
    if (searchQuery.trim()) params.q = searchQuery.trim()
    if (skillsParam) params.skills = skillsParam
    if (locationFilter) params.location = locationFilter
    if (employmentType) params.employment_type = employmentType
    if (salaryMin) params.salary_min = Number(salaryMin)

    vacanciesApi
      .list(params)
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [searchQuery, skillsParam, locationFilter, employmentType, salaryMin, page, infinite])

  const toggleSkill = (skill: string) => {
    const next = selectedSkills.includes(skill)
      ? selectedSkills.filter((s) => s !== skill)
      : [...selectedSkills, skill]
    updateParam('skills', next.join(','))
  }

  const filterPanel = (
    <div className="space-y-4">
      <Input
        placeholder={t('home.searchPlaceholder')}
        value={localQuery}
        onChange={(e) => onSearchInput(e.target.value)}
      />
      <Select
        value={locationFilter}
        onChange={(e) => updateParam('location', e.target.value)}
        options={[{ value: '', label: t('common.anyCity') }, ...CITIES_KZ.map((c) => ({ value: c, label: c }))]}
      />
      <Select
        value={employmentType}
        onChange={(e) => updateParam('employment_type', e.target.value)}
        options={[{ value: '', label: t('employment.anyType') }, ...EMPLOYMENT_TYPES.map((emp) => ({ value: emp, label: t(`employment.${emp}`) }))]}
      />
      <div>
        <p className="mb-2 text-sm font-medium">{t('jobs.skills') || 'Навыки'}</p>
        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((s) => (
            <Chip key={s} active={selectedSkills.includes(s)} onClick={() => toggleSkill(s)}>{s}</Chip>
          ))}
        </div>
      </div>
      <Input type="number" placeholder="От ₸" value={salaryMin} onChange={(e) => updateParam('salary_min', e.target.value)} />
      <Button variant="ghost" onClick={() => { setSearchParams({}, { replace: true }); setPage(1) }}>
        {t('common.reset') || 'Сбросить'}
      </Button>
    </div>
  )

  const titleRow = (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="catalog-kicker">Карьера · Казахстан</p>
        <h1 className={inStudentCabinet ? 'text-2xl font-bold text-[var(--color-heading)]' : undefined}>{t('nav.vacancies')}</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="md:hidden" onClick={() => setMobileFilters(true)}>
          {t('common.filters') || 'Фильтры'}
          {activeFilterCount ? ` · ${activeFilterCount}` : ''}
        </Button>
        <Chip active={view === 'grid'} onClick={() => setView('grid')}>
          Карточки
        </Chip>
        <Chip active={view === 'list'} onClick={() => setView('list')}>
          Список
        </Chip>
      </div>
    </div>
  )

  const main = (
    <div className="catalog-main space-y-6">
      {inStudentCabinet && titleRow}
      <p className="text-sm text-[var(--color-text-muted)]">{t('jobs.found') || 'Найдено'} {jobs.length}</p>
      {loading ? <PageLoading /> : jobs.length === 0 ? (
        <EmptyState title={t('home.noVacancies')} description={t('home.enterCriteria')} />
      ) : view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {jobs.map((j) => (
            <VacancyCard key={j.id} job={j} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {jobs.map((j) => (
            <VacancyCard key={j.id} job={j} variant="list" showApply onApply={() => { window.location.href = `/jobs/${j.id}` }} />
          ))}
        </div>
      )}
      {!infinite && page > 1 && (
        <Button variant="outline" onClick={() => setPage((p) => p - 1)}>←</Button>
      )}
      <Button variant="outline" disabled={infinite && !canLoadMore} onClick={() => setPage((p) => p + 1)}>
        {infinite ? (t('common.loadMore') || 'Загрузить ещё') : (t('common.next') || 'Далее')}
      </Button>
      <button type="button" className="text-sm text-[var(--color-primary)]" onClick={() => { setInfinite((v) => !v); setPage(1) }}>
        {infinite ? (t('jobs.classicPages') || 'Показывать страницами') : (t('jobs.infiniteScroll') || 'Бесконечная прокрутка')}
      </button>
      {mobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setMobileFilters(false)}>
          <div className="absolute bottom-0 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="mb-4 font-bold">{t('common.filters') || 'Фильтры'}</h2>
            {filterPanel}
            <Button className="mt-4 w-full" onClick={() => setMobileFilters(false)}>{t('common.apply') || 'Применить'}</Button>
          </div>
        </div>
      )}
    </div>
  )

  const layout = (
    <>
      {!inStudentCabinet && (
        <CatalogPageHeader placement="jobs_inline" sidebarWidth={280}>
          {titleRow}
        </CatalogPageHeader>
      )}
      <div className="catalog-layout flex gap-6">
        <aside className="catalog-filters hidden w-[280px] shrink-0 rounded-[var(--radius-md)] bg-white p-4 shadow-sm lg:block">
          <h2 className="mb-4 font-semibold">{t('common.filters') || 'Фильтры'}</h2>
          {filterPanel}
        </aside>
        <div className="min-w-0 flex-1">{main}</div>
      </div>
    </>
  )

  if (inStudentCabinet) return <RoleLayout role="student">{layout}</RoleLayout>
  return layout
}
