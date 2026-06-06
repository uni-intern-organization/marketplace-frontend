import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { applicationsApi, matchingApi, walletApi, freelanceApi, hackathonsApi, profileApi } from '../../api'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { Chip } from '../../components/ui/Chip'
import { JobCard } from '../../components/cards/JobCard'
import { formatDateTime } from '../../utils/helpers'
import type { VacancyWithScore } from '../../types'
import { BannerSlot } from '../../components/banners/BannerSlot'

function greeting(t: (k: string) => string) {
  const h = new Date().getHours()
  if (h < 12) return t('dashboard.goodMorning') || 'Доброе утро'
  if (h < 18) return t('dashboard.goodAfternoon') || 'Добрый день'
  return t('dashboard.goodEvening') || 'Добрый вечер'
}

export function StudentDashboard() {
  const { profile } = useAuth()
  const { t } = useLocale()
  const name = profile && 'full_name' in profile ? profile.full_name : null
  const [loading, setLoading] = useState(true)
  const [completion, setCompletion] = useState(0)
  const [appsCount, setAppsCount] = useState(0)
  const [freelanceCount, setFreelanceCount] = useState(0)
  const [walletBalance, setWalletBalance] = useState(0)
  const [nextHackathon, setNextHackathon] = useState<string | null>(null)
  const [recTab, setRecTab] = useState<'vacancies' | 'freelance' | 'hackathons'>('vacancies')
  const [recs, setRecs] = useState<{ vacancies: VacancyWithScore[]; freelance_tasks: Array<{ id: string; title: string }>; hackathons: Array<{ id: string; title: string }> }>({ vacancies: [], freelance_tasks: [], hackathons: [] })
  const [activity, setActivity] = useState<Array<{ id: string; title: string; body: string; created_at: string }>>([])

  useEffect(() => {
    Promise.all([
      profileApi.getProfileCompletion().then(({ data }) => setCompletion(data.percent)).catch(() => {}),
      applicationsApi.list().then(({ data }) => setAppsCount(data.filter((a) => ['new', 'viewed', 'under_review', 'interview_invited', 'interview_scheduled', 'awaiting_decision', 'offer_sent'].includes(a.status)).length)).catch(() => {}),
      freelanceApi.listMine().then(({ data }) => setFreelanceCount(data.filter((t) => t.status === 'assigned' || t.status === 'in_progress').length)).catch(() => {}),
      walletApi.getMe().then(({ data }) => setWalletBalance(data.balance_kzt ?? 0)).catch(() => {}),
      hackathonsApi.list().then(({ data }) => setNextHackathon(data[0]?.title ?? null)).catch(() => {}),
      matchingApi.getRecommendations().then(({ data }) => setRecs(data)).catch(() => {}),
      profileApi.getActivity().then(({ data }) => setActivity(data)).catch(() => {}),
    ]).finally(() => setLoading(false))
  }, [])

  if (loading) return <RoleLayout role="student"><PageLoading /></RoleLayout>

  return (
    <RoleLayout role="student">
      <div className="space-y-8">
        <div className="workspace-hero flex flex-wrap items-start justify-between gap-4 rounded-[var(--radius-md)] bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-heading)]">{greeting(t)}{name ? `, ${name}!` : '!'}</h1>
            {completion >= 100 ? (
              <p className="mt-2 text-[var(--color-success)]">✓ {t('dashboard.profileComplete') || 'Профиль полностью заполнен'}</p>
            ) : (
              <div className="mt-3 max-w-md">
                <div className="mb-1 flex justify-between text-sm">
                  <span>{t('dashboard.profileProgress') || 'Профиль заполнен на'} {completion}%</span>
                  <Link to="/student/profile" className="text-[var(--color-primary)]">{t('dashboard.improveProfile') || 'Улучшить'}</Link>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--color-bg-muted)]">
                  <div className="h-full bg-[var(--color-primary)]" style={{ width: `${completion}%` }} />
                </div>
              </div>
            )}
          </div>
          {completion < 100 && (
            <Link to="/student/onboarding"><Button variant="outline">{t('onboarding.continue') || 'Продолжить онбординг'}</Button></Link>
          )}
        </div>

        <div className="workspace-metrics grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Widget title={String(appsCount)} subtitle={t('dashboard.myApplications')} to="/student/applications" link={t('dashboard.goTo')} />
          <Widget title={String(freelanceCount)} subtitle={t('freelance.myTasks')} to="/student/my-freelance" link={t('dashboard.goTo')} />
          <Widget title={nextHackathon ?? '—'} subtitle={t('nav.hackathons')} to="/hackathons" link={t('dashboard.goTo')} />
          <Widget title={`₸ ${walletBalance.toLocaleString('ru-RU')}`} subtitle={t('sidebar.wallet')} to="/student/wallet" link={t('dashboard.goTo')} />
        </div>

        <BannerSlot placement="student_dashboard" className="aspect-[336/280] w-full max-w-[336px]" objectFit="cover" />

        <section>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[var(--color-heading)]">✨ {t('recommendations.title')}</h2>
          <div className="mb-4 flex gap-2">
            {(['vacancies', 'freelance', 'hackathons'] as const).map((tab) => (
              <Chip key={tab} active={recTab === tab} onClick={() => setRecTab(tab)}>
                {tab === 'vacancies' ? t('nav.vacancies') : tab === 'freelance' ? t('nav.freelance') : t('nav.hackathons')}
              </Chip>
            ))}
          </div>
          <div className="flex gap-4 overflow-x-auto">
            {recTab === 'vacancies' && recs.vacancies.slice(0, 6).map((j) => (
              <div key={j.id} className="min-w-[280px]"><JobCard job={j} showMatch /></div>
            ))}
            {recTab === 'freelance' && recs.freelance_tasks.slice(0, 6).map((task) => (
              <Link key={task.id} to={`/freelance/${task.id}`} className="min-w-[240px] rounded-[var(--radius-md)] border bg-white p-4">{task.title}</Link>
            ))}
            {recTab === 'hackathons' && recs.hackathons.slice(0, 6).map((h) => (
              <Link key={h.id} to={`/hackathons/${h.id}`} className="min-w-[240px] rounded-[var(--radius-md)] border bg-white p-4">{h.title}</Link>
            ))}
          </div>
        </section>

        <aside>
          <h2 className="mb-4 text-lg font-bold text-[var(--color-heading)]">{t('dashboard.activity') || 'Лента активности'}</h2>
          <div className="space-y-3 rounded-[var(--radius-md)] bg-white p-4 shadow-sm">
            {activity.length === 0 ? <p className="text-sm text-[var(--color-text-muted)]">{t('notifications.empty')}</p> : activity.map((a) => (
              <div key={a.id} className="border-b border-[var(--color-border)] pb-2 last:border-0">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{a.body}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{formatDateTime(a.created_at)}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </RoleLayout>
  )
}

function Widget({ title, subtitle, to, link }: { title: string; subtitle: string; to: string; link: string }) {
  return (
    <Card className="workspace-metric flex flex-col">
      <CardHeader><CardTitle className="text-2xl">{title}</CardTitle></CardHeader>
      <p className="text-sm text-[var(--color-text-muted)]">{subtitle}</p>
      <Link to={to} className="mt-auto pt-4 text-sm text-[var(--color-primary)]">{link} →</Link>
    </Card>
  )
}
