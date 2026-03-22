import { api } from './client'

export interface SearchUserResult {
  id: string
  email: string
  role: string
}

export interface SearchStudentResult {
  id: string
  email: string
  skills: string
  education: string
  experience_years: number
  location: string
  availability: string
}

export const searchApi = {
  users(params: { role?: string; email?: string }) {
    const q = new URLSearchParams()
    if (params.role) q.set('role', params.role)
    if (params.email) q.set('email', params.email)
    return api.get<SearchUserResult[]>(`/api/search/users?${q.toString()}`)
  },

  students(params: { skills?: string; experience_min?: number; location?: string; education?: string }) {
    const q = new URLSearchParams()
    if (params.skills) q.set('skills', params.skills)
    if (params.experience_min != null) q.set('experience_min', String(params.experience_min))
    if (params.location) q.set('location', params.location)
    if (params.education) q.set('education', params.education)
    return api.get<SearchStudentResult[]>(`/api/search/students?${q.toString()}`)
  },

  /** Полный профиль студента по ID (для страницы кандидата из заявок). Бэкенд: GET /api/students/:id */
  getStudentById(id: string) {
    return api.get<SearchStudentResult>(`/api/students/${encodeURIComponent(id)}`)
  },
}
