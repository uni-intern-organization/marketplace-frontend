export interface FreelanceTask {
  id: string
  recruiter_id: string
  title: string
  description: string
  category: string
  budget_kzt: number
  deadline: string
  required_skills: string
  status: string
  escrow_status: string
  created_at: string
}

export interface CreateFreelanceTaskRequest {
  title: string
  description?: string
  category?: string
  budget_kzt: number
  deadline: string
  required_skills?: string
}
