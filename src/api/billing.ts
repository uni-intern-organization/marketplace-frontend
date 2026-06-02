import { api } from './client'
import type { BillingAnalytics, BillingMe, BillingPlansResponse } from '../types/billing'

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
}
