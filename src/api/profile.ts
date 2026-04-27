import { api } from './client'
import type { UpdateStudentProfileRequest, UpdateRecruiterProfileRequest } from '../types'

export const profileApi = {
  updateStudent(data: UpdateStudentProfileRequest) {
    return api.patch('/api/me/profile', data)
  },

  updateRecruiter(data: UpdateRecruiterProfileRequest) {
    return api.patch('/api/me/recruiter', data)
  },

  getUser(id: string) {
    return api.get<{ id: string; email: string; role: string }>(`/api/users?id=${encodeURIComponent(id)}`)
  },
}
