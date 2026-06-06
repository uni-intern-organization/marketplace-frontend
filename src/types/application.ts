export interface Application {
  id: string
  student_id: string
  recruiter_id: string
  /** Опционально: идентификатор и название вакансии, на которую откликнулся студент */
  vacancy_id?: string
  vacancy_title?: string
  /** Опционально: название компании рекрутера */
  recruiter_company_name?: string
  /** Опционально: контакт студента (если бэкенд отдаёт прямо в заявке) */
  student_email?: string
  student_full_name?: string
  cover_letter?: string
  status: string
  interview_format?: 'online' | 'offline'
  interview_message?: string
  proposed_slots?: string[]
  interview_scheduled_at?: string
  decision_reason?: string
  offer_start_date?: string
  offer_terms?: string
  offer_duration?: string
  created_at: string
}

export interface CreateApplicationRequest {
  recruiter_id: string
  /** ID вакансии, на которую откликается студент (обязательно для бэкенда) */
  vacancy_id?: string
  invitation_id?: string
  cover_letter?: string
}

/** Статусы отклика; `Completed` — стажировка завершена (нужен для отзывов о стажировке). */
export type ApplicationStatus =
  | 'new'
  | 'viewed'
  | 'under_review'
  | 'interview_invited'
  | 'interview_scheduled'
  | 'awaiting_decision'
  | 'offer_sent'
  | 'hired'
  | 'rejected'
  | 'rejected_after_interview'
  | 'completed'

export interface UpdateApplicationRequest {
  status: ApplicationStatus
  interview_format?: 'online' | 'offline'
  interview_message?: string
  proposed_slots?: string[]
  interview_scheduled_at?: string
  decision_reason?: string
  offer_start_date?: string
  offer_terms?: string
  offer_duration?: string
}
