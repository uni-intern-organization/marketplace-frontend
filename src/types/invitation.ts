export interface Invitation {
  id: string
  recruiter_id: string
  student_id: string
  /** Опционально: название компании рекрутера (если бэкенд отдаёт) */
  recruiter_company_name?: string
  /** Опционально: идентификатор и название вакансии, по которой приглашение */
  vacancy_id?: string
  vacancy_title?: string
  message?: string
  status: string
  created_at: string
}

export interface CreateInvitationRequest {
  student_id: string
  vacancy_id?: string
  message?: string
}

export type InvitationStatus = 'pending' | 'accepted' | 'declined'
