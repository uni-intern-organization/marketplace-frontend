import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { billingApi } from '../../api'
import type { PaidPlanId } from '../../api/billing'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'
import { useLocale } from '../../contexts/LocaleContext'
import type { BillingPlan } from '../../types/billing'
import { billingFeatureLabel, billingPlanDescription, billingPlanName } from '../../utils/billingTranslations'

const PAID_PLANS: PaidPlanId[] = ['starter', 'business', 'corporate']

export function BillingConfirmPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const planId = (params.get('plan') ?? '') as PaidPlanId
  const [plan, setPlan] = useState<BillingPlan | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!PAID_PLANS.includes(planId)) {
      navigate('/recruiter/billing?tab=compare', { replace: true })
      return
    }
    billingApi
      .getPlans()
      .then(({ data }) => {
        const found = data.plans.find((p) => p.id === planId)
        if (!found) {
          navigate('/recruiter/billing?tab=compare', { replace: true })
          return
        }
        setPlan(found)
      })
      .catch(() => navigate('/recruiter/billing', { replace: true }))
      .finally(() => setLoading(false))
  }, [planId, navigate])

  if (loading) return <PageLoading />

  if (!plan) return null

  return (
      <div className="mx-auto max-w-lg space-y-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
          {t('billing.testModeBanner')}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('billing.confirmTitle')}</h1>
          <p className="mt-1 text-slate-600">{t('billing.confirmSubtitle')}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{billingPlanName(t, plan.id, plan.name)}</CardTitle>
          </CardHeader>
          <p className="text-3xl font-bold text-indigo-600">{plan.price_kzt.toLocaleString()} ₸</p>
          <p className="mt-2 text-sm text-slate-600">{billingPlanDescription(t, plan.id, plan.description)}</p>
          <p className="mt-3 text-sm font-medium text-slate-700">{t('billing.confirmPeriod')}</p>
          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            {plan.features.map((f) => (
              <li key={f}>• {billingFeatureLabel(t, f)}</li>
            ))}
          </ul>
        </Card>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate(`/recruiter/billing/pay?plan=${plan.id}`)}>
            {t('billing.confirmProceed')}
          </Button>
          <Link to="/recruiter/billing?tab=compare">
            <Button variant="outline">{t('common.cancel')}</Button>
          </Link>
        </div>
      </div>
  )
}
