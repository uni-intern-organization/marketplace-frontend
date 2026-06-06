import { api, publicApi } from './client'
import type { CreateFreelanceTaskRequest, FreelanceTask } from '../types/freelance'

export const freelanceApi = {
  list(category?: string, minBudget?: number, maxBudget?: number) {
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (minBudget) params.set('min_budget', String(minBudget))
    if (maxBudget) params.set('max_budget', String(maxBudget))
    return publicApi.get<FreelanceTask[]>(`/api/freelance/tasks${params.size ? `?${params}` : ''}`)
  },
  get(id: string) {
    return publicApi.get<FreelanceTask>(`/api/freelance/tasks?id=${id}`)
  },
  listMine() {
    return api.get<FreelanceTask[]>('/api/freelance/tasks?mine=true')
  },
  create(data: CreateFreelanceTaskRequest) {
    return api.post<FreelanceTask>('/api/freelance/tasks', data)
  },
  propose(taskId: string, message: string) {
    return api.post<{ id: string; status: string }>(`/api/freelance/proposals?task_id=${taskId}`, { message })
  },
  updateProposal(id: string, status: string) {
    return api.patch(`/api/freelance/proposals?id=${id}`, { status })
  },
  submit(taskId: string, deliverable_key: string, student_note?: string) {
    return api.post(`/api/freelance/submissions?task_id=${taskId}`, { deliverable_key, student_note })
  },
  reviewSubmission(id: string, status: 'accepted' | 'revision_requested', revisionNote?: string) {
    return api.patch(`/api/freelance/submissions?id=${id}`, { status, revision_note: revisionNote })
  },
  getSubmission(taskId: string) {
    return api.get<{ submission: FreelanceSubmission | null }>(`/api/freelance/submissions?task_id=${encodeURIComponent(taskId)}`)
  },
  complete(taskId: string) {
    return api.post<{ status: string; payout_kzt: number; fee_kzt: number }>(`/api/freelance/tasks/complete?task_id=${taskId}`, {})
  },
  dispute(taskId: string, reason: string) {
    return api.post(`/api/freelance/disputes?task_id=${taskId}`, { reason })
  },

  listProposals(taskId: string) {
    return api.get<{ proposals: FreelanceProposal[] }>(`/api/freelance/proposals?task_id=${encodeURIComponent(taskId)}`)
  },

  listDisputes() {
    return api.get<{ disputes: FreelanceDispute[] }>('/api/moderator/disputes')
  },
}

export interface FreelanceProposal {
  id: string
  task_id: string
  student_id: string
  message: string
  status: string
  created_at: string
}

export interface FreelanceDispute {
  id: string
  task_id: string
  opened_by: string
  reason: string
  status: string
  created_at: string
}

export interface FreelanceSubmission {
  id: string
  deliverable_key?: string
  student_note: string
  revision_count: number
  revision_note: string
  status: string
}
