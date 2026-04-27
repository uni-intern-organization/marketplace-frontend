import { api, publicApi } from './client'
import type { Vacancy, VacancyWithScore, CreateVacancyRequest, VacancyFilters } from '../types'

export const vacanciesApi = {
  /** Публичный каталог (гости): без Bearer, см. publicApi в client.ts */
  list(filters?: VacancyFilters) {
    const params = new URLSearchParams()
    if (filters?.q?.trim()) params.set('q', filters.q.trim())
    if (filters?.skills) params.set('skills', filters.skills)
    if (filters?.location) params.set('location', filters.location)
    if (filters?.employment_type) params.set('employment_type', filters.employment_type)
    if (filters?.min_experience_years != null) params.set('min_experience_years', String(filters.min_experience_years))
    if (filters?.limit) params.set('limit', String(filters.limit))
    const query = params.toString()
    return publicApi.get<Vacancy[]>(`/api/vacancies${query ? `?${query}` : ''}`)
  },

  getById(id: string) {
    return publicApi.get<Vacancy>(`/api/vacancies?id=${encodeURIComponent(id)}`)
  },

  getMine() {
    return api.get<Vacancy[]>('/api/vacancies/mine')
  },

  create(data: CreateVacancyRequest) {
    return api.post<Vacancy>('/api/vacancies', data)
  },

  update(id: string, data: Partial<CreateVacancyRequest>) {
    return api.patch(`/api/vacancies?id=${encodeURIComponent(id)}`, data)
  },

  delete(id: string) {
    return api.delete(`/api/vacancies?id=${encodeURIComponent(id)}`)
  },
}

export const matchingApi = {
  getRecommendations() {
    return api.get<VacancyWithScore[]>('/api/match/recommendations')
  },

  getCandidatesForVacancy(vacancyId: string) {
    return api.get<import('../types/matching').CandidateResponse[]>(
      `/api/match/vacancy?id=${encodeURIComponent(vacancyId)}`
    )
  },
}
