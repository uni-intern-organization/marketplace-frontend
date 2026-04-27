import { api } from './client'
import type { Application, CreateApplicationRequest } from '../types'

export const applicationsApi = {
  list() {
    return api.get<Application[]>('/api/applications')
  },

  create(data: CreateApplicationRequest) {
    return api.post<Application>('/api/applications', data)
  },

  updateStatus(id: string, status: 'viewed' | 'accepted' | 'rejected') {
    return api.patch<{ status: string }>(`/api/applications?id=${encodeURIComponent(id)}`, { status })
  },
}
