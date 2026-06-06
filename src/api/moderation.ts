import { api } from './client'
import type { ModerationQueueItem } from '../types/platform'
import type { Vacancy } from '../types/vacancy'

export type ModerationAction = 'approve' | 'reject' | 'needs_revision'

export interface ReviewRequest {
  action: ModerationAction
  reason?: string
  comment?: string
  fraud?: boolean
}

export const moderationApi = {
  createComplaint(data: { target_type: string; target_id: string; reason: string; details?: string }) {
    return api.post('/api/complaints', data)
  },

  getVacancyQueue() {
    return api.get<{ items: Vacancy[] }>('/api/moderator/queue')
  },

  getInternshipQueue() {
    return api.get<{ items: Vacancy[] }>('/api/moderator/queue?type=internships')
  },

  getHackathonQueue() {
    return api.get<{ items: ModerationQueueItem[] }>('/api/moderator/queue?type=hackathons')
  },

  reviewVacancy(id: string, data: ReviewRequest) {
    return api.patch<{ status: string }>(`/api/moderator/vacancies?id=${encodeURIComponent(id)}`, data)
  },

  reviewHackathon(id: string, data: ReviewRequest) {
    return api.patch<{ status: string }>(`/api/moderator/hackathons?id=${encodeURIComponent(id)}`, data)
  },

  resolveDispute(id: string, resolution: string, favor_student: boolean) {
    return api.patch<{ status: string }>(`/api/admin/freelance/disputes?id=${encodeURIComponent(id)}`, {
      resolution,
      favor_student,
    })
  },

  escalateDispute(id: string, resolution: string) {
    return api.patch<{ status: string }>(`/api/admin/freelance/disputes?id=${encodeURIComponent(id)}`, {
      action: 'escalate',
      resolution,
    })
  },

  getFreelanceQueue() {
    return api.get<{ items: import('../types/freelance').FreelanceTask[] }>('/api/moderator/queue?type=freelance')
  },

  reviewFreelance(id: string, data: ReviewRequest) {
    return api.patch<{ status: string }>(`/api/moderator/freelance?id=${encodeURIComponent(id)}`, data)
  },

  getStats() {
    return api.get<ModeratorStats>('/api/moderator/stats')
  },

  listComplaints(status = 'open') {
    return api.get<{ complaints: UserComplaint[] }>(`/api/moderator/complaints?status=${encodeURIComponent(status)}`)
  },

  getComplaintContext(id: string) {
    return api.get<ComplaintContext>(`/api/moderator/complaints/context?id=${encodeURIComponent(id)}`)
  },

  patchComplaint(id: string, action: 'upheld' | 'dismiss' | 'escalate' | 'warn_recruiter', resolution?: string) {
    return api.patch<{ status: string }>(`/api/moderator/complaints?id=${encodeURIComponent(id)}`, {
      action,
      resolution,
    })
  },

  getDisputeDetail(id: string) {
    return api.get<DisputeDetail>(`/api/moderator/disputes/detail?id=${encodeURIComponent(id)}`)
  },

  createStaffTask(data: { title: string; description?: string; entity_type?: string; entity_id?: string }) {
    return api.post<{ id: string }>('/api/moderator/staff-tasks', data)
  },

  listVerifications(status?: string) {
    const q = status ? `?status=${encodeURIComponent(status)}` : ''
    return api.get<{ verifications: RecruiterVerificationAdmin[] }>(`/api/moderator/verifications${q}`)
  },

  reviewVerification(recruiterId: string, status: string, comment?: string) {
    return api.patch<{ status: string }>(
      `/api/moderator/verifications?recruiter_id=${encodeURIComponent(recruiterId)}`,
      { status, comment },
    )
  },
}

export interface ModeratorStats {
  pending_vacancies: number
  pending_hackathons: number
  pending_freelance: number
  open_complaints: number
}

export interface UserComplaint {
  id: string
  reporter_id: string
  target_type: string
  target_id: string
  reason: string
  details?: string
  status: string
  resolution?: string
  created_at: string
}

export interface RecruiterVerificationAdmin {
  id: string
  recruiter_id: string
  bin: string
  status: string
  comment?: string
  document_key?: string
  created_at: string
}

export interface ComplaintContext {
  complaint: UserComplaint
  review?: { id: string; application_id: string; reviewer_id: string; rating: number; comment: string; created_at: string }
  application?: { id: string; status: string; student_id: string; recruiter_id: string; vacancy_id: string; decision_reason?: string }
  messages?: { id: string; sender_id: string; body: string; created_at: string }[]
}

export interface DisputeDetail {
  dispute: { id: string; task_id: string; opened_by: string; reason: string; status: string; created_at: string }
  task?: { id: string; title: string; description: string; budget_kzt: number; status: string; recruiter_id: string }
  submission?: { id: string; student_id: string; deliverable_key?: string; student_note?: string; status: string }
}
