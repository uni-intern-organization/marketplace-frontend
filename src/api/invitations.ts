import { api } from './client'
import type { Invitation, CreateInvitationRequest } from '../types'

export const invitationsApi = {
  list() {
    return api.get<Invitation[]>('/api/invitations')
  },

  create(data: CreateInvitationRequest) {
    return api.post<Invitation>('/api/invitations', data)
  },

  updateStatus(id: string, status: 'accepted' | 'declined') {
    return api.patch<{ status: string }>(`/api/invitations?id=${encodeURIComponent(id)}`, { status })
  },
}
