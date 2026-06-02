import { api } from './client'
import type { ModerationQueueItem } from '../types/platform'
import type { Vacancy } from '../types/vacancy'

export type ModerationAction = 'approve' | 'reject' | 'needs_revision'

export interface ReviewRequest {
  action: ModerationAction
  reason?: string
  comment?: string
}

export const moderationApi = {
  getVacancyQueue() {
    return api.get<{ items: Vacancy[] }>('/api/moderator/queue')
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
}
