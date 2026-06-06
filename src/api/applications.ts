import { api } from './client'
import type { Application, CreateApplicationRequest, UpdateApplicationRequest } from '../types'

export const applicationsApi = {
  list() {
    return api.get<Application[]>('/api/applications')
  },

  create(data: CreateApplicationRequest) {
    return api.post<Application>('/api/applications', data)
  },

  updateStatus(id: string, data: UpdateApplicationRequest | UpdateApplicationRequest['status']) {
    return api.patch<{ status: string }>(
      `/api/applications?id=${encodeURIComponent(id)}`,
      typeof data === 'string' ? { status: data } : data,
    )
  },

  createReview(applicationId: string, rating: number, comment: string) {
    return api.post<{ status: string }>('/api/application-reviews', {
      application_id: applicationId,
      rating,
      comment,
    })
  },
}
