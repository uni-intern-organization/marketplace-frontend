export interface Invitation {
  id: string
  recruiter_id: string
  student_id: string
  message?: string
  status: string
  created_at: string
}

export interface CreateInvitationRequest {
  student_id: string
  message?: string
}

export type InvitationStatus = 'pending' | 'accepted' | 'declined'
