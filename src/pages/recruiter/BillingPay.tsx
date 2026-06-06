import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { billingApi } from '../../api'
import type { PaidPlanId, PaymentMethodId } from '../../api/billing'
import { invalidateBilling } from '../../hooks/useBilling'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { BillingPlan } from '../../types/billing'
import { billingPlanName } from '../../utils/billingTranslations'

const PAID_PLANS: PaidPlanId[] = ['starter', 'business', 'corporate']
const METHODS: { id: PaymentMethodId; labelKey: 'payMethodKaspi' | 'payMethodCard' | 'payMethodStripe' }[] = [
  { id: 'kaspi', labelKey: 'payMethodKaspi' },
  { id: 'card', labelKey: 'payMethodCard' },
  { id: 'stripe', labelKey: 'payMethodStripe' },
]

export function BillingPayPage() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const { refreshMe } = useAuth()
  const [params] = useSearchParams()
  const planId = (params.get('plan') ?? '') as PaidPlanId
  const [plan, setPlan] = useState<BillingPlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [paying, setPaying] = useState(false)
  const [method, setMethod] = useState<PaymentMethodId>('card')
  const [card, setCard] = useState('4242 4242 4242 4242')
  const [expiry, setExpiry] = useState('12/28')
  const [cvv, setCvv] = useState('123')

  useEffect(() => {
    if (!PAID_PLANS.includes(planId)) {
      navigate('/recruiter/billing', { replace: true })
      return
    }
    billingApi
      .getPlans()
      .then(({ data }) => {
        const found = data.plans.find((p) => p.id === planId)
        if (!found) navigate('/recruiter/billing', { replace: true })
        else setPlan(found)
      })
      .catch(() => navigate('/recruiter/billing', { replace: true }))
      .finally(() => setLoading(false))
  }, [planId, navigate])

  const pay = async () => {
    if (!plan) return
    const digits = card.replace(/\s/g, '')
    const simulateFailure = digits.startsWith('4000')
    setPaying(true)
    try {
      const { data: checkout } = await billingApi.checkout(planId, method)
      await new Promise((r) => setTimeout(r, 2500))
      const { data: result } = await billingApi.confirmPayment(checkout.session_id, simulateFailure)
      if (simulateFailure || result.status === 'failed') {
        toast.error(t('billing.payDeclined'))
        return
      }
      invalidateBilling()
      await refreshMe()
      navigate(
        `/recruiter/billing/success?session=${result.session_id}&plan=${result.plan}&expires=${encodeURIComponent(result.plan_expires_at)}&amount=${result.amount_kzt}`,
      )
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setPaying(false)
    }
  }

  if (loading) return <PageLoading />
  if (!plan) return null

  return (
      <div className="mx-auto max-w-lg space-y-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
          {t('billing.testModeBanner')}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('billing.payTitle')}</h1>
          <p className="mt-1 text-slate-600">
            {billingPlanName(t, plan.id, plan.name)} — {plan.price_kzt.toLocaleString()} ₸
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('billing.tabPaymentMethods')}</CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            {METHODS.map((m) => (
              <Button
                key={m.id}
                size="sm"
                variant={method === m.id ? 'primary' : 'outline'}
                onClick={() => setMethod(m.id)}
              >
                {t(`billing.${m.labelKey}`)}
              </Button>
            ))}
          </div>
        </Card>

        {(method === 'card' || method === 'stripe') && (
          <Card className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('billing.cardNumber')}</label>
              <input
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                value={card}
                onChange={(e) => setCard(e.target.value)}
                placeholder="4242 4242 4242 4242"
              />
              <p className="mt-1 text-xs text-slate-500">{t('billing.testCardHint')}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">MM/YY</label>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">CVV</label>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                />
              </div>
            </div>
          </Card>
        )}

        {method === 'kaspi' && (
          <Card>
            <p className="text-sm text-slate-600">{t('billing.payMethodKaspiHint')}</p>
            <div className="mt-4 flex h-32 items-center justify-center rounded-lg bg-red-50 text-sm font-medium text-red-800">
              Kaspi QR (тест)
            </div>
          </Card>
        )}

        <div className="flex flex-wrap gap-3">
          <Button loading={paying} onClick={pay}>
            {paying ? t('billing.payProcessing') : t('billing.checkoutPay')}
          </Button>
          <Link to={`/recruiter/billing/confirm?plan=${plan.id}`}>
            <Button variant="outline">{t('common.back')}</Button>
          </Link>
        </div>
      </div>
  )
}
