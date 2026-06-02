import { api } from './client'

import type {

  UpdateStudentProfileRequest,

  UpdateRecruiterProfileRequest,

  ProfileCompletion,

  ProfileVisibilitySettings,

} from '../types'



export interface RecruiterVerification {

  id: string

  recruiter_id: string

  bin: string

  status: string

  comment?: string

  document_key?: string

  created_at: string

  updated_at: string

}



export const profileApi = {

  getProfileCompletion() {

    return api.get<ProfileCompletion>('/api/me/profile/completion')

  },



  updateStudent(data: UpdateStudentProfileRequest) {

    return api.patch('/api/me/profile', data)

  },



  updateRecruiter(data: UpdateRecruiterProfileRequest) {

    return api.patch('/api/me/recruiter', data)

  },



  getVisibility() {

    return api.get<ProfileVisibilitySettings>('/api/me/profile/visibility')

  },



  updateVisibility(data: Partial<ProfileVisibilitySettings>) {

    return api.patch<{ status: string }>('/api/me/profile/visibility', data)

  },



  getUser(id: string) {

    return api.get<{ id: string; email: string; role: string; profile?: unknown }>(`/api/users?id=${encodeURIComponent(id)}`)

  },



  getStudentPublic(id: string) {

    return api.get<{ id: string; profile?: import('../types').StudentProfileResponse }>(`/api/students/${encodeURIComponent(id)}`)

  },



  submitVerification(bin: string, document_key?: string) {

    return api.post<RecruiterVerification>('/api/me/verification', { bin, document_key })

  },



  getVerification() {

    return api.get<RecruiterVerification | { status: string }>('/api/me/verification')

  },

  getActivity() {
    return api.get<Array<{ id: string; type: string; title: string; body: string; created_at: string }>>('/api/me/activity')
  },

}

