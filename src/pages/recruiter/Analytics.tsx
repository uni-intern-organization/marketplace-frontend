import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { billingApi } from '../../api'
import { ApiError } from '../../api/client'
import { useLocale } from '../../contexts/LocaleContext'
import type { BillingAnalytics } from '../../types/billing'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { showBillingUpsellToast } from '../../utils/billingToast'

export function RecruiterAnalyticsPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<BillingAnalytics | null>(null)

  useEffect(() => {
    billingApi
      .getAnalytics()
      .then(({ data }) => setStats(data))
      .catch((e) => {
        if (e instanceof ApiError && e.code === 'subscription_required') {
          showBillingUpsellToast(t, navigate, e)
        } else {
          toast.error(e instanceof Error ? e.message : t('common.noResults'))
        }
      })
      .finally(() => setLoading(false))
  }, [navigate, t])

  if (loading) return <PageLoading />

  if (!stats) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-slate-600">{t('billing.analyticsLocked')}</p>
        <Link to="/recruiter/billing">
          <Button>{t('billing.upgradeCta')}</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">{t('billing.analyticsTitle')}</h1>
        <Link to="/recruiter/billing">
          <Button variant="outline" size="sm">{t('billing.title')}</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('billing.statVacancies')}</CardTitle>
          </CardHeader>
          <p className="text-3xl font-bold text-indigo-600">{stats.vacancy_count}</p>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('billing.statInvitations')}</CardTitle>
          </CardHeader>
          <p className="text-lg text-slate-700">
            {t('billing.invitationsSummary')
              .replace('{sent}', String(stats.invitations_sent))
              .replace('{accepted}', String(stats.invitations_accepted))}
          </p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('billing.statApplications')}</CardTitle>
        </CardHeader>
        <ul className="space-y-2 text-sm text-slate-700">
          {Object.entries(stats.applications_by_status).length === 0 ? (
            <li>{t('common.noResults')}</li>
          ) : (
            Object.entries(stats.applications_by_status).map(([status, count]) => (
              <li key={status} className="flex justify-between">
                <span>{status}</span>
                <span className="font-semibold">{count}</span>
              </li>
            ))
          )}
        </ul>
      </Card>
    </div>
  )
}
