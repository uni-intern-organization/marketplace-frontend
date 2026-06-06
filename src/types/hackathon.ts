export interface Hackathon {
  id: string
  organizer_id: string
  title: string
  description: string
  theme: string
  format: string
  prize_pool_kzt: number
  min_participants: number
  max_participants: number
  starts_at: string
  ends_at: string
  registration_deadline: string
  listing_fee_paid: boolean
  status: string
  registration_count?: number
  registered?: boolean
}

export interface CreateHackathonRequest {
  title: string
  description?: string
  theme?: string
  format?: string
  prize_pool_kzt?: number
  min_participants?: number
  max_participants?: number
  starts_at?: string
  ends_at?: string
  registration_deadline?: string
}

export interface PortfolioResponse {
  student_id: string
  internships: Array<{
    application_id: string
    status: string
    vacancy_id: string | null
    company_name?: string
    vacancy_title?: string
    started_at?: string | null
    completed_at?: string
  }>
  freelance: Array<{ task_id: string; category: string; budget_kzt: number; status: string; avg_rating: number }>
  achievements: Array<{ hackathon_id: string; theme: string; place: number; prize_amount_kzt: number; internship_offer: boolean }>
  reviews: Array<{ id: string; application_id: string; rating: number; comment: string; company_name: string; created_at: string }>
}
