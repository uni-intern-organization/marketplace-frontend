export interface Application {
  id: string
  student_id: string
  recruiter_id: string
  cover_letter?: string
  status: string
  created_at: string
}

export interface CreateApplicationRequest {
  recruiter_id: string
  invitation_id?: string
  cover_letter?: string
}

export type ApplicationStatus = 'pending' | 'viewed' | 'accepted' | 'rejected'
