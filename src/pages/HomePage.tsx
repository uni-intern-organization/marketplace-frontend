import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { showGuestAuthRequiredToast } from '../utils/guestAuthToast'
import { useAuth } from '../contexts/AuthContext'
import { useLocale } from '../contexts/LocaleContext'
import { vacanciesApi, searchApi } from '../api'
import type { Vacancy } from '../types'
import type { BlogPost } from '../types/community'
import { communityStore, COMMUNITY_UPDATED_EVENT } from '../services/communityStore'
import type { SearchStudentResult } from '../api/search'
import { JobCard } from '../components/cards/JobCard'
import { CandidateCard } from '../components/cards/CandidateCard'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Button } from '../components/ui/Button'
import { PageLoading } from '../components/ui/Loading'
import { EmptyState } from '../components/ui/EmptyState'
import { EMPLOYMENT_TYPES, CITIES_KZ } from '../utils/constants'

const STUDENT_HERO_IMAGES = [
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=1600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&auto=format&fit=crop&q=80',
]

export function HomePage() {
  const { isAuthenticated, role } = useAuth()
  const { t } = useLocale()
  const navigate = useNavigate()
  const cityOptions = [
    { value: '', label: t('common.anyCity') },
    ...CITIES_KZ.map(c => ({ value: c, label: c })),
  ]
  const employmentOptions = [
    { value: '', label: t('employment.anyType') },
    ...EMPLOYMENT_TYPES.map(emp => ({ value: emp, label: t(`employment.${emp}`) })),
  ]

  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [jobsLoading, setJobsLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [employmentType, setEmploymentType] = useState('')

  const [candidates, setCandidates] = useState<SearchStudentResult[]>([])
  const [candidatesLoading, setCandidatesLoading] = useState(false)
  const [candidatesSearched, setCandidatesSearched] = useState(false)
  const [candidatesSearchError, setCandidatesSearchError] = useState(false)
  const [candSkills, setCandSkills] = useState('')
  const [candCity, setCandCity] = useState('')
  const [candExperience, setCandExperience] = useState('')
  const [candEducation, setCandEducation] = useState('')

  const isRecruiter = isAuthenticated && role === 'recruiter'

  const [studentHeroIndex, setStudentHeroIndex] = useState(0)
  const [blogPreview, setBlogPreview] = useState<BlogPost[]>([])

  useEffect(() => {
    const load = () => setBlogPreview(communityStore.listPosts().slice(0, 3))
    load()
    window.addEventListener(COMMUNITY_UPDATED_EVENT, load)
    return () => window.removeEventListener(COMMUNITY_UPDATED_EVENT, load)
  }, [])

  useEffect(() => {
    const total = STUDENT_HERO_IMAGES.length
    if (total <= 1) return
    const id = window.setInterval(() => {
      setStudentHeroIndex((prev) => (prev + 1) % total)
    }, 8000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (isRecruiter) return
    let cancelled = false
    const params: import('../types').VacancyFilters = { limit: 50 }
    if (keyword.trim()) params.skills = keyword.trim()
    if (location) params.location = location
    if (employmentType) params.employment_type = employmentType

    setJobsLoading(true)
    vacanciesApi
      .list(params)
      .then(({ data }) => { if (!cancelled) setJobs(data) })
      .catch(() => { if (!cancelled) setJobs([]) })
      .finally(() => { if (!cancelled) setJobsLoading(false) })
    return () => { cancelled = true }
  }, [isRecruiter, keyword, location, employmentType])

  const handleSearchCandidates = () => {
    setCandidatesSearched(true)
    setCandidatesSearchError(false)
    setCandidatesLoading(true)
    const params: { skills?: string; experience_min?: number; location?: string; education?: string } = {}
    if (candSkills.trim()) params.skills = candSkills.trim()
    if (candCity) params.location = candCity
    if (candExperience !== '') {
      const n = parseInt(candExperience, 10)
      if (!Number.isNaN(n) && n >= 0) params.experience_min = n
    }
    if (candEducation.trim()) params.education = candEducation.trim()

    searchApi
      .students(params)
      .then((res) => {
        const data = res?.data
        setCandidates(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        setCandidates([])
        setCandidatesSearchError(true)
      })
      .finally(() => setCandidatesLoading(false))
  }

  if (isRecruiter) {
    return (
      <div className="min-h-[60vh]">
        {/* Hero для рекрутеров: HR/рекрутер с ноутбуком */}
        <section className="relative min-h-[220px] overflow-hidden rounded-2xl bg-slate-800 shadow-xl sm:min-h-[280px] md:min-h-[320px]">
          <img
            src="https://images.unsplash.com/photo-1758876202014-6b2062bed4e8?w=1200"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-800/60 to-slate-900/40" />
          <div className="relative flex h-full min-h-[220px] flex-col justify-end p-6 sm:min-h-[280px] sm:justify-center sm:p-8 md:min-h-[320px] md:p-10">
            <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl md:text-4xl">
              {t('home.findCandidates')}
            </h1>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-200 drop-shadow-sm sm:text-lg">
              {t('home.searchCandidatesHint')}
            </p>
          </div>
        </section>

        {/* Форма поиска — удобная карточка */}
        <section className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            <Input
              label={t('common.skills')}
              placeholder={t('common.skillsPlaceholder')}
              value={candSkills}
              onChange={e => setCandSkills(e.target.value)}
              className="min-w-0 sm:col-span-2 lg:col-span-3"
            />
            <Select
              label={t('common.city')}
              options={cityOptions}
              value={candCity}
              onChange={e => setCandCity(e.target.value)}
              className="w-full sm:col-span-2 lg:col-span-2"
            />
            <Input
              type="number"
              min={0}
              label={t('common.minExperience')}
              placeholder={t('common.minExperience')}
              value={candExperience}
              onChange={e => setCandExperience(e.target.value)}
              className="w-full sm:col-span-2 lg:col-span-2"
            />
            <Input
              label={t('common.education')}
              placeholder={t('common.education')}
              value={candEducation}
              onChange={e => setCandEducation(e.target.value)}
              className="min-w-0 sm:col-span-2 lg:col-span-3"
            />
            <Button
              onClick={handleSearchCandidates}
              disabled={candidatesLoading}
              className="w-full sm:col-span-2 lg:col-span-2 lg:w-auto"
            >
              {candidatesLoading ? t('common.search') : t('common.find')}
            </Button>
          </div>
        </section>

        {/* Блок результатов */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">
            {t('home.candidates')}
            {!candidatesLoading && candidatesSearched && (
              <span className="ml-2 font-normal text-slate-500">({candidates.length})</span>
            )}
          </h2>

          {!candidatesSearched ? (
            <p className="mt-4 text-slate-500 leading-relaxed">
              {t('home.enterCriteria')}
            </p>
          ) : candidatesLoading ? (
            <div className="mt-6">
              <PageLoading />
            </div>
          ) : candidates.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                title={
                  candidatesSearchError
                    ? t('home.searchError')
                    : candCity
                      ? t('home.noCandidatesByCity')
                      : candSkills.trim()
                        ? t('home.noCandidatesBySkill')
                        : t('home.noCandidates')
                }
                description={candidatesSearchError ? undefined : t('common.changeFilters')}
              />
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {candidates.map(c => (
                <li key={c.id}>
                  <CandidateCard
                    candidate={c}
                    onSelect={(candidate) => {
                      navigate(`/recruiter/candidates/${candidate.id}`, { state: { candidate } })
                    }}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-indigo-100 bg-indigo-50/40 px-5 py-4">
          <p className="text-sm text-slate-700">{t('blog.subtitle')}</p>
          <Link
            to="/blog"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm ring-1 ring-indigo-200 transition hover:bg-indigo-50"
          >
            {t('nav.blog')}
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-[60vh]">
        {/* Hero для студентов: слайдер из 3–4 фото */}
        <section className="relative min-h-[220px] overflow-hidden rounded-2xl bg-slate-800 shadow-xl sm:min-h-[280px] md:min-h-[320px]">
          <div className="absolute inset-0">
            {STUDENT_HERO_IMAGES.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                  idx === studentHeroIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/85 via-slate-800/60 to-slate-900/40" />
          </div>
          <div className="relative flex h-full min-h-[220px] flex-col justify-end p-6 sm:min-h-[280px] sm:justify-center sm:p-8 md:min-h-[320px] md:p-10">
            <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl md:text-4xl">
              {t('home.findInternship')}
            </h1>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-200 drop-shadow-sm sm:text-lg">
              {t('home.searchPlaceholder')}. {t('common.city')}, {t('employment.anyType')}.
            </p>
          </div>
        </section>

        {/* Форма поиска вакансий (как в макете) */}
        <section className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <form
            className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5"
            onSubmit={(e) => {
              e.preventDefault()
              if (!isAuthenticated) {
                showGuestAuthRequiredToast(t, navigate)
              }
            }}
          >
            <div className="lg:col-span-4">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('jobs.jobTitle')}
              </label>
              <input
                type="text"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                placeholder={t('home.searchPlaceholder')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('jobs.location')}
              </label>
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {cityOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t('jobs.employmentType')}
              </label>
              <select
                value={employmentType}
                onChange={e => setEmploymentType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {employmentOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-base font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                {t('common.find')}
              </button>
            </div>
          </form>
        </section>

      <section className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-800">
            {t('home.vacancies')}
            {!jobsLoading && <span className="ml-2 text-slate-500">({jobs.length})</span>}
          </h2>
          {isAuthenticated && role === 'student' && (
            <Link
              to="/student/recommendations"
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              {t('home.recommendationsLink')}
            </Link>
          )}
        </div>

        {jobsLoading ? (
          <PageLoading />
        ) : jobs.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title={t('home.noVacancies')}
              description={t('common.changeFilters')}
            />
            {!isAuthenticated && (
              <p className="mt-4 text-center text-sm text-slate-500">
                <Link to="/register" className="font-medium text-indigo-600 hover:underline">
                  {t('home.registerLink')}
                </Link>
                {t('home.or')}
                <Link to="/login" className="font-medium text-indigo-600 hover:underline">
                  {t('home.loginLink')}
                </Link>
                {t('home.signInPromptSuffix')}
              </p>
            )}
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {jobs.map((job) => (
              <li key={job.id}>
                <JobCard job={job} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">{t('home.blogSectionTitle')}</h2>
          <Link to="/blog" className="text-sm font-medium text-indigo-600 hover:underline">
            {t('home.blogSectionMore')}
          </Link>
        </div>
        <ul className="mt-6 space-y-4">
          {blogPreview.map((post) => (
            <li key={post.id}>
              <Link
                to={`/blog/${post.slug}`}
                className="flex gap-4 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/80 p-3 transition hover:border-indigo-200 hover:bg-white sm:p-4"
              >
                {post.cover_image ? (
                  <div className="flex h-24 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 p-1.5 ring-1 ring-slate-200/80 sm:h-28 sm:w-32">
                    <img
                      src={post.cover_image}
                      alt=""
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-indigo-600 line-clamp-2 sm:line-clamp-1">{post.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{post.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {!isAuthenticated && jobs.length > 0 && (
        <div className="mt-10 rounded-xl border border-indigo-100 bg-indigo-50/50 p-6 text-center">
          <p className="text-slate-700">
            {t('home.signInToApply')}
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                toast(t('home.signInToApply'), { icon: '✨', duration: 4000 })
                setTimeout(() => navigate('/login'), 400)
              }}
            >
              {t('nav.login')}
            </Button>
            <Button
              onClick={() => {
                toast(t('home.signInToApply'), { icon: '✨', duration: 4000 })
                setTimeout(() => navigate('/register'), 400)
              }}
            >
              {t('nav.register')}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
