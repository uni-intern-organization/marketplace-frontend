import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api'
import type { AdminDashboard } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function AdminDashboard() {
  const { t } = useLocale()
  const [data, setData] = useState<AdminDashboard | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi.getDashboard().then(({ data: d }) => setData(d)).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoading />

  const stats = [
    { label: t('admin.activeStudents'), value: data?.active_students_30d ?? 0 },
    { label: t('admin.activeRecruiters'), value: data?.active_recruiters ?? 0 },
    { label: t('admin.activeVacancies'), value: data?.active_vacancies ?? 0 },
    { label: t('admin.activeFreelance'), value: data?.active_freelance_tasks ?? 0 },
    { label: t('admin.monthlyRevenue'), value: `${(data?.monthly_revenue_kzt ?? 0).toLocaleString()} ₸` },
  ]

  const revenueBars = [
    { label: t('admin.revenuePublications'), value: data?.revenue_publications ?? 0 },
    { label: t('admin.revenueSubscriptions'), value: data?.revenue_subscriptions ?? 0 },
    { label: t('admin.revenueFreelance'), value: data?.revenue_freelance_fee ?? 0 },
    { label: t('admin.revenueHackathons'), value: data?.revenue_hackathons ?? 0 },
  ]
  const maxBar = Math.max(...revenueBars.map((b) => b.value), 1)

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.title')}</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardHeader><CardTitle>{s.label}</CardTitle></CardHeader>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle>{t('admin.revenueChart')}</CardTitle></CardHeader>
          <div className="space-y-3">
            {revenueBars.map((bar) => (
              <div key={bar.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{bar.label}</span>
                  <span className="font-medium">{bar.value.toLocaleString()} ₸</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-indigo-500 transition-all"
                    style={{ width: `${Math.round((bar.value / maxBar) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Link to="/admin/users"><Button variant="outline">{t('sidebar.users')}</Button></Link>
          <Link to="/admin/finances"><Button variant="outline">{t('sidebar.finances')}</Button></Link>
          <Link to="/admin/tariffs"><Button variant="outline">{t('admin.tariffsTitle')}</Button></Link>
          <Link to="/admin/verifications"><Button variant="outline">{t('admin.verificationsTitle')}</Button></Link>
          <Link to="/admin/audit"><Button variant="outline">{t('sidebar.audit')}</Button></Link>
        </div>
      </div>
    </RoleLayout>
  )
}
