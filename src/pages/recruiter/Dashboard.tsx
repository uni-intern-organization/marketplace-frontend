import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { billingApi, vacanciesApi, applicationsApi } from '../../api'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import type { BillingMe } from '../../types/billing'
import type { Vacancy } from '../../types'

export function RecruiterDashboard() {
  const { profile } = useAuth()
  const { t } = useLocale()
  const [billing, setBilling] = useState<BillingMe | null>(null)
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [newApps, setNewApps] = useState(0)
  const name = profile && 'company_name' in profile ? profile.company_name : null

  useEffect(() => {
    billingApi.getMe().then(({ data }) => setBilling(data)).catch(() => {})
    vacanciesApi.getMine().then(({ data }) => setJobs(data.filter((j) => j.status === 'active').slice(0, 5))).catch(() => {})
    applicationsApi.list().then(({ data }) => setNewApps(data.filter((a) => a.status === 'pending').length)).catch(() => {})
  }, [])

  const attention = [
    newApps > 0 ? { text: `${newApps} новых откликов`, to: '/recruiter/applications', cta: t('dashboard.goTo') } : null,
    jobs.some((j) => j.expires_at) ? { text: 'Объявление скоро истекает', to: '/recruiter/jobs', cta: 'Продлить' } : null,
  ].filter(Boolean) as Array<{ text: string; to: string; cta: string }>

  return (
    <RoleLayout role="recruiter">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-heading)]">{name || t('dashboard.recruiterTitle')}</h1>
          <p className="text-[var(--color-text-muted)]">{t('dashboard.recruiterSubtitle')}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard title={String(jobs.length)} subtitle="Активные объявления" to="/recruiter/jobs" />
          <MetricCard title={String(newApps)} subtitle="Новые отклики" to="/recruiter/applications" highlight={newApps > 0} />
          <MetricCard title={billing?.publications_used != null ? `${billing.publications_used}/${billing.publications_quota ?? '—'}` : '—'} subtitle={t('billing.currentPlan')} to="/recruiter/billing" />
          <MetricCard title={billing?.plan ?? 'free'} subtitle="Тариф" to="/recruiter/billing" />
        </div>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">{t('dashboard.myJobs')}</h2>
            <Link to="/recruiter/jobs/new"><Button size="sm">{t('nav.postJob')}</Button></Link>
          </div>
          <div className="overflow-x-auto rounded-[var(--radius-md)] bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-[var(--color-text-muted)]"><th className="p-3">Название</th><th className="p-3">Статус</th><th className="p-3"></th></tr></thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id} className="border-b">
                    <td className="p-3 font-medium">{j.title}</td>
                    <td className="p-3">{j.status}</td>
                    <td className="p-3"><Link to="/recruiter/applications" className="text-[var(--color-primary)]">Отклики</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {attention.length > 0 && (
          <section>
            <h2 className="mb-4 text-lg font-bold">Требует вашего внимания</h2>
            <div className="space-y-2">
              {attention.map((a) => (
                <div key={a.text} className="flex items-center justify-between rounded-[var(--radius-md)] bg-white p-4 shadow-sm">
                  <span>{a.text}</span>
                  <Link to={a.to}><Button size="sm" variant="outline">{a.cta}</Button></Link>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </RoleLayout>
  )
}

function MetricCard({ title, subtitle, to, highlight }: { title: string; subtitle: string; to: string; highlight?: boolean }) {
  return (
    <Card className={highlight ? 'border-[var(--color-accent)]' : ''}>
      <CardHeader><CardTitle className={highlight ? 'text-[var(--color-accent)]' : ''}>{title}</CardTitle></CardHeader>
      <p className="text-sm text-[var(--color-text-muted)]">{subtitle}</p>
      <Link to={to} className="mt-3 inline-block text-sm text-[var(--color-primary)]">→</Link>
    </Card>
  )
}
