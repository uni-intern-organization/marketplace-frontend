export interface Vacancy {
  id: string
  recruiter_id: string
  title: string
  description: string
  company_name?: string
  required_skills: string
  location: string
  employment_type: string
  min_experience_years: number
  listing_tier?: 'basic' | 'standard' | 'premium'
  status?: string
  expires_at?: string | null
  is_featured?: boolean
  featured_until?: string | null
  company_verified?: boolean
  created_at: string
}

export interface VacancyWithScore extends Vacancy {
  match_score: number
  matched_skills?: string[]
  missing_skills?: string[]
  match_explanation?: string
}

export interface CreateVacancyRequest {
  title: string
  company_name?: string
  description?: string
  required_skills?: string
  location?: string
  employment_type?: string
  min_experience_years?: number
  listing_tier?: 'basic' | 'standard' | 'premium'
}

export interface VacancyFilters {
  q?: string
  skills?: string
  location?: string
  employment_type?: string
  min_experience_years?: number
  salary_min?: number
  salary_max?: number
  created_after?: string
  limit?: number
  offset?: number
  tier?: string
  premium?: boolean
}
