import { api, publicApi } from './client'
import type { BillingAnalytics, BillingMe, BillingPlansResponse } from '../types/billing'

export type PaidPlanId = 'starter' | 'business' | 'corporate'
export type PaymentMethodId = 'kaspi' | 'card' | 'stripe'

export const billingApi = {
  getPlans() {
    return api.get<BillingPlansResponse>('/api/billing/plans')
  },

  getMe() {
    return api.get<BillingMe>('/api/billing/me')
  },

  subscribe(plan: 'starter' | 'business' | 'corporate' | 'pro' | 'pro_monthly_5' = 'pro') {
    return api.post<{ status: string; plan: string; plan_expires_at: string; publications_quota?: number }>(
      '/api/billing/subscribe',
      { plan },
    )
  },

  /** @deprecated use subscribe */
  subscribePro(plan: 'pro' | 'pro_monthly_5' = 'pro') {
    return this.subscribe(plan)
  },

  publishVacancy(vacancyId: string, listingTier: 'basic' | 'standard' | 'premium') {
    return api.post<{ status: string; listing_tier: string; price_kzt: number }>('/api/billing/publish-vacancy', {
      vacancy_id: vacancyId,
      listing_tier: listingTier,
    })
  },

  promoteVacancy(vacancyId: string) {
    return api.post<{ status: string; featured_until: string }>('/api/billing/promote-vacancy', {
      vacancy_id: vacancyId,
    })
  },

  getAnalytics() {
    return api.get<BillingAnalytics>('/api/billing/analytics')
  },

  async checkout(plan: PaidPlanId, method: PaymentMethodId) {
    const { data: plansData } = await api.get<BillingPlansResponse>('/api/billing/plans')
    const planRow = plansData.plans.find((p) => p.id === plan)
    if (!planRow) throw new Error('plan not found')
    return api.post<{ session_id: string; external_id: string; status: string }>('/api/billing/checkout', {
      purpose: 'subscription',
      amount_kzt: planRow.price_kzt,
      metadata: { plan, payment_method: method },
    })
  },

  async confirmPayment(sessionId: string, simulateFailure?: boolean) {
    if (simulateFailure) {
      return {
        data: {
          status: 'failed' as const,
          session_id: sessionId,
          plan: '',
          plan_expires_at: '',
          amount_kzt: 0,
        },
      }
    }
    await publicApi.post('/api/payments/webhook', { session_id: sessionId })
    const { data: me } = await api.get<BillingMe>('/api/billing/me')
    return {
      data: {
        status: 'completed' as const,
        session_id: sessionId,
        plan: me.plan,
        plan_expires_at: me.plan_expires_at ?? new Date().toISOString(),
        amount_kzt: 0,
      },
    }
  },
}
