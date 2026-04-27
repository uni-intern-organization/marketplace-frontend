export interface Vacancy {
  id: string
  recruiter_id: string
  title: string
  description: string
  required_skills: string
  location: string
  employment_type: string
  min_experience_years: number
  created_at: string
}

export interface VacancyWithScore extends Vacancy {
  match_score: number
}

export interface CreateVacancyRequest {
  title: string
  company_name?: string
  description?: string
  required_skills?: string
  location?: string
  employment_type?: string
  min_experience_years?: number
}

export interface VacancyFilters {
  q?: string
  skills?: string
  location?: string
  employment_type?: string
  min_experience_years?: number
  limit?: number
}
