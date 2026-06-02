export type RecruiterPlan = 'free' | 'starter' | 'business' | 'corporate' | 'pro'

export interface BillingMe {
  plan: RecruiterPlan
  plan_expires_at?: string | null
  vacancy_count: number
  max_vacancies: number
  is_pro: boolean
  features: string[]
  publications_quota?: number
  publications_used?: number
}

export interface BillingPlan {
  id: string
  name: string
  price_kzt: number
  period: string
  description: string
  features: string[]
}

export interface BillingPlansResponse {
  plans: BillingPlan[]
  promotion: {
    id: string
    name: string
    price_kzt: number
    period: string
    description: string
  }
}

export interface BillingAnalytics {
  vacancy_count: number
  applications_by_status: Record<string, number>
  invitations_sent: number
  invitations_accepted: number
}
