import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { billingApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import type { BillingPlan } from '../../types/billing'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'
import { billingFeatureLabel, billingPlanDescription, billingPlanName } from '../../utils/billingTranslations'

export function AdminTariffs() {
  const { t } = useLocale()
  const [plans, setPlans] = useState<BillingPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    billingApi
      .getPlans()
      .then(({ data }) => setPlans(data.plans))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [t])

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.tariffsTitle')}</h1>
        <p className="text-sm text-slate-600">{t('admin.tariffsHint')}</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.id}>
              <CardHeader><CardTitle>{billingPlanName(t, plan.id, plan.name)}</CardTitle></CardHeader>
              <p className="text-xl font-bold">
                {plan.price_kzt === 0 ? t('billing.freePrice') : `${plan.price_kzt.toLocaleString()} ₸`}
              </p>
              <p className="mt-2 text-sm text-slate-600">{billingPlanDescription(t, plan.id, plan.description)}</p>
              <ul className="mt-3 space-y-1 text-sm text-slate-700">
                {plan.features.map((f) => (
                  <li key={f}>• {billingFeatureLabel(t, f)}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </RoleLayout>
  )
}
