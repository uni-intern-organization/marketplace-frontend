import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { useLocale } from '../../contexts/LocaleContext'
import { billingPlanName } from '../../utils/billingTranslations'

export function BillingSuccessPage() {
  const { t } = useLocale()
  const [params] = useSearchParams()
  const plan = params.get('plan') ?? ''
  const expires = params.get('expires') ?? ''
  const amount = params.get('amount') ?? ''
  const session = params.get('session') ?? ''

  const expiresLabel = expires ? new Date(expires).toLocaleDateString() : '—'

  return (
      <div className="mx-auto max-w-lg space-y-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
          {t('billing.testModeBanner')}
        </div>
        <Card className="border-green-200 bg-green-50/40">
          <CardHeader>
            <CardTitle className="text-green-800">{t('billing.successTitle')}</CardTitle>
          </CardHeader>
          <p className="text-slate-700">{t('billing.successSubtitle')}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">{t('billing.currentPlan')}</dt>
              <dd className="font-semibold">{billingPlanName(t, plan, plan)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">{t('billing.expires')}</dt>
              <dd className="font-semibold">{expiresLabel}</dd>
            </div>
            {amount && (
              <div className="flex justify-between">
                <dt className="text-slate-500">{t('billing.txAmount')}</dt>
                <dd className="font-semibold">{Number(amount).toLocaleString()} ₸</dd>
              </div>
            )}
            {session && (
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-slate-500">ID</dt>
                <dd className="truncate font-mono text-xs">{session}</dd>
              </div>
            )}
          </dl>
        </Card>
        <div className="flex flex-wrap gap-3">
          <Link to="/recruiter">
            <Button>{t('billing.successGoDashboard')}</Button>
          </Link>
          <Link to="/recruiter/billing">
            <Button variant="outline">{t('billing.successGoBilling')}</Button>
          </Link>
        </div>
      </div>
  )
}
