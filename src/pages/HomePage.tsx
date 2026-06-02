import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { vacanciesApi, freelanceApi, hackathonsApi } from '../api'
import type { FreelanceTask } from '../types/freelance'
import type { Hackathon } from '../types/hackathon'
import type { Vacancy } from '../types'
import { JobCard } from '../components/cards/JobCard'
import { HeroSection } from '../components/home/HeroSection'
import { ProductCards } from '../components/home/ProductCards'
import { StatsSection } from '../components/home/StatsSection'
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel'
import { PageLoading } from '../components/ui/Loading'
import { Chip } from '../components/ui/Chip'

export function HomePage() {
  const { t } = useLocale()
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [freelance, setFreelance] = useState<FreelanceTask[]>([])
  const [hackathons, setHackathons] = useState<Hackathon[]>([])
  const [loading, setLoading] = useState(true)
  const [howTab, setHowTab] = useState<'student' | 'recruiter' | 'organizer'>('student')

  useEffect(() => {
    Promise.all([
      vacanciesApi.list({ limit: 6 }).then(({ data }) => setJobs(data.slice(0, 6))).catch(() => setJobs([])),
      freelanceApi.list().then(({ data }) => setFreelance(data.slice(0, 6))).catch(() => setFreelance([])),
      hackathonsApi.list().then(({ data }) => setHackathons(data.slice(0, 3))).catch(() => setHackathons([])),
    ]).finally(() => setLoading(false))
  }, [])

  const howSteps = {
    student: [t('home.howStudent1'), t('home.howStudent2'), t('home.howStudent3'), t('home.howStudent4')],
    recruiter: [t('home.howRecruiter1'), t('home.howRecruiter2'), t('home.howRecruiter3'), t('home.howRecruiter4')],
    organizer: [t('home.howRecruiter2'), t('home.howRecruiter3'), t('home.howRecruiter4'), t('home.howStudent4')],
  }

  if (loading) return <PageLoading />

  return (
    <div className="space-y-16 pb-16">
      <HeroSection />

      <p className="text-center text-sm text-[var(--color-text-muted)]">Steppy Marketplace</p>

      <ProductCards />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--color-heading)]">{t('home.vacancies')}</h2>
          <Link to="/jobs" className="text-sm text-[var(--color-primary)]">{t('home.recommendationsLink')}</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {jobs.map((j) => (
            <div key={j.id} className="min-w-[280px] shrink-0">
              <JobCard job={j} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--color-heading)]">{t('home.statFreelance')}</h2>
          <Link to="/freelance" className="text-sm text-[var(--color-primary)]">{t('home.recommendationsLink')}</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {freelance.map((task) => (
            <Link key={task.id} to={`/freelance/${task.id}`} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 hover:shadow-md">
              <p className="font-semibold text-[var(--color-heading)]">{task.title}</p>
              <p className="mt-2 text-lg font-bold text-[var(--color-primary)]">₸ {task.budget_kzt?.toLocaleString('ru-RU')}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-[var(--color-heading)]">{t('nav.hackathons')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {hackathons.map((h) => (
            <Link key={h.id} to={`/hackathons/${h.id}`} className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white">
              <div className="h-24 bg-gradient-to-r from-[var(--color-primary)] to-indigo-400" />
              <div className="p-4">
                <h3 className="font-semibold">{h.title}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{h.theme}</p>
                <p className="mt-2 font-bold text-[var(--color-accent)]">₸ {h.prize_pool_kzt?.toLocaleString('ru-RU')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-bold text-[var(--color-heading)]">{t('home.howItWorks')}</h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {(['student', 'recruiter', 'organizer'] as const).map((tab) => (
            <Chip key={tab} active={howTab === tab} onClick={() => setHowTab(tab)}>
              {tab === 'student' ? t('roles.student') : tab === 'recruiter' ? t('roles.recruiter') : t('hackathons.create')}
            </Chip>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {howSteps[howTab].map((step, i) => (
            <div key={i} className="rounded-[var(--radius-md)] bg-white p-4 text-center shadow-sm">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-sm font-bold text-[var(--color-primary)]">{i + 1}</span>
              <p className="mt-3 text-sm text-[var(--color-text)]">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <StatsSection />
      <TestimonialsCarousel />
    </div>
  )
}
