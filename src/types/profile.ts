export interface StudentProfileResponse {
  full_name?: string
  phone?: string
  bio?: string
  resume_url?: string | null
  skills?: string
  education?: string
  experience_years?: number
  location?: string
  availability?: string
  github_url?: string
  linkedin_url?: string
  telegram_url?: string
  behance_url?: string
  university?: string
  course_year?: number
  specialty?: string
  gpa?: number | null
  avatar_url?: string | null
}

export interface ProfileVisibilitySettings {
  skills_visibility: string
  education_visibility: string
  experience_visibility: string
  portfolio_visibility: string
  hackathons_visibility: string
  reviews_visibility: string
}

export interface RecruiterProfileResponse {
  company_name?: string
  full_name?: string
  phone?: string
  logo_url?: string | null
}

export interface RecruiterBillingInfo {
  plan: string
  plan_expires_at?: string | null
  is_pro: boolean
  features: string[]
}

export interface MeResponse {
  user_id: string
  email: string
  role: string
  profile?: StudentProfileResponse | RecruiterProfileResponse | Record<string, string>
  billing?: RecruiterBillingInfo
}

export interface UpdateStudentProfileRequest {
  full_name?: string
  phone?: string
  bio?: string
  skills?: string
  education?: string
  experience_years?: number
  location?: string
  availability?: string
  github_url?: string
  linkedin_url?: string
  telegram_url?: string
  behance_url?: string
  university?: string
  course_year?: number
  specialty?: string
  gpa?: number
}

export interface UpdateRecruiterProfileRequest {
  company_name?: string
  full_name?: string
  phone?: string
}
