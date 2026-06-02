import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { billingApi } from '../../api'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { CheckoutModal } from '../../components/billing/CheckoutModal'
import type { BillingMe, BillingPlan } from '../../types/billing'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { billingFeatureLabel, billingPlanDescription, billingPlanName } from '../../utils/billingTranslations'

const PAID_PLANS = ['starter', 'business', 'corporate'] as const
type BillingTab = 'current' | 'history' | 'payment' | 'compare'

export function RecruiterBillingPage() {
  const { t } = useLocale()
  const { refreshMe } = useAuth()
  const [tab, setTab] = useState<BillingTab>('current')
  const [loading, setLoading] = useState(true)
  const [me, setMe] = useState<BillingMe | null>(null)
  const [plans, setPlans] = useState<BillingPlan[]>([])
  const [checkoutPlan, setCheckoutPlan] = useState<BillingPlan | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [plansRes, meRes] = await Promise.all([billingApi.getPlans(), billingApi.getMe()])
      setPlans(plansRes.data.plans.filter((p) => p.id !== 'pro'))
      setMe(meRes.data)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const subscribe = async () => {
    if (!checkoutPlan || !PAID_PLANS.includes(checkoutPlan.id as typeof PAID_PLANS[number])) return
    await billingApi.subscribe(checkoutPlan.id as typeof PAID_PLANS[number])
    toast.success(t('billing.subscribed'))
    await refreshMe()
    await load()
  }

  const tabs: { id: BillingTab; label: string }[] = [
    { id: 'current', label: t('billing.tabCurrent') },
    { id: 'history', label: t('billing.tabHistory') },
    { id: 'payment', label: t('billing.tabPaymentMethods') },
    { id: 'compare', label: t('billing.tabCompare') },
  ]

  if (loading) return <PageLoading />

  const activePlan = me?.plan ?? 'free'

  return (
    <RoleLayout role="recruiter">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('billing.title')}</h1>
          <p className="mt-1 text-slate-600">{t('billing.subtitle')}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label }) => (
            <Button key={id} variant={tab === id ? 'primary' : 'outline'} size="sm" onClick={() => setTab(id)}>
              {label}
            </Button>
          ))}
        </div>

        {tab === 'current' && me && (
          <Card className="border-indigo-100 bg-indigo-50/40">
            <CardHeader><CardTitle>{t('billing.currentPlan')}</CardTitle></CardHeader>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={activePlan !== 'free' ? 'success' : 'default'}>{billingPlanName(t, activePlan, activePlan)}</Badge>
              <span className="text-sm text-slate-600">
                {t('billing.vacancyUsage')
                  .replace('{count}', String(me.vacancy_count))
                  .replace('{max}', me.max_vacancies < 0 ? '∞' : String(me.max_vacancies))}
              </span>
              {me.plan_expires_at && (
                <span className="text-sm text-slate-500">
                  {t('billing.expires')}: {new Date(me.plan_expires_at).toLocaleDateString()}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-amber-700">{t('billing.demoNote')}</p>
          </Card>
        )}

        {tab === 'history' && (
          <Card>
            <CardHeader><CardTitle>{t('billing.tabHistory')}</CardTitle></CardHeader>
            <p className="text-sm text-slate-500">{t('billing.historyEmpty')}</p>
          </Card>
        )}

        {tab === 'payment' && (
          <Card>
            <CardHeader><CardTitle>{t('billing.tabPaymentMethods')}</CardTitle></CardHeader>
            <p className="text-sm text-slate-600">•••• 4242 — {t('billing.demoCard')}</p>
            <Button variant="outline" size="sm" className="mt-4">{t('billing.addCard')}</Button>
          </Card>
        )}

        {tab === 'compare' && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => {
              const isCurrent = activePlan === plan.id
              const isPaid = PAID_PLANS.includes(plan.id as typeof PAID_PLANS[number])
              return (
                <Card key={plan.id} className={plan.id === 'business' ? 'ring-2 ring-indigo-400' : ''}>
                  <CardHeader><CardTitle>{billingPlanName(t, plan.id, plan.name)}</CardTitle></CardHeader>
                  <p className="text-2xl font-bold">
                    {plan.price_kzt === 0 ? t('billing.freePrice') : `${plan.price_kzt.toLocaleString()} ₸`}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{billingPlanDescription(t, plan.id, plan.description)}</p>
                  <ul className="mt-3 space-y-1 text-sm text-slate-600">
                    {plan.features.map((f) => (
                      <li key={f}>• {billingFeatureLabel(t, f)}</li>
                    ))}
                  </ul>
                  {isPaid && (
                    <Button className="mt-4 w-full" disabled={isCurrent} onClick={() => setCheckoutPlan(plan)}>
                      {isCurrent ? t('billing.currentPlanActive') : t('billing.subscribeDemo')}
                    </Button>
                  )}
                </Card>
              )
            })}
          </div>
        )}

        <CheckoutModal
          open={checkoutPlan != null}
          plan={checkoutPlan}
          onClose={() => setCheckoutPlan(null)}
          onConfirm={subscribe}
        />
      </div>
    </RoleLayout>
  )
}
