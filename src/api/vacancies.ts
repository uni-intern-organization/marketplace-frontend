import { api, publicApi } from './client'
import type { Vacancy, VacancyWithScore, CreateVacancyRequest, VacancyFilters } from '../types'
import { STORAGE_TOKEN_KEY } from '../utils/constants'

/** Бэкенд часто требует JWT на GET /api/vacancies; гостям — без токена (publicApi). */
function catalogClient() {
  if (typeof localStorage === 'undefined') return publicApi
  const token = localStorage.getItem(STORAGE_TOKEN_KEY)
  return typeof token === 'string' && token.trim() ? api : publicApi
}

export const vacanciesApi = {
  list(filters?: VacancyFilters) {
    const params = new URLSearchParams()
    if (filters?.q?.trim()) params.set('q', filters.q.trim())
    if (filters?.skills) params.set('skills', filters.skills)
    if (filters?.location) params.set('location', filters.location)
    if (filters?.employment_type) params.set('employment_type', filters.employment_type)
    if (filters?.min_experience_years != null) params.set('min_experience_years', String(filters.min_experience_years))
    if (filters?.salary_min != null) params.set('salary_min', String(filters.salary_min))
    if (filters?.salary_max != null) params.set('salary_max', String(filters.salary_max))
    if (filters?.created_after) params.set('created_after', filters.created_after)
    if (filters?.limit) params.set('limit', String(filters.limit))
    if (filters?.offset != null) params.set('offset', String(filters.offset))
    if (filters?.tier) params.set('tier', filters.tier)
    if (filters?.premium) params.set('premium', 'true')
    const query = params.toString()
    return catalogClient().get<Vacancy[]>(`/api/vacancies${query ? `?${query}` : ''}`)
  },

  getById(id: string) {
    return catalogClient().get<Vacancy>(`/api/vacancies?id=${encodeURIComponent(id)}`)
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

  addFavorite(vacancyId: string) {
    return api.post<{ status: string }>(`/api/vacancies/favorites?vacancy_id=${encodeURIComponent(vacancyId)}`, {})
  },

  removeFavorite(vacancyId: string) {
    return api.delete(`/api/vacancies/favorites?vacancy_id=${encodeURIComponent(vacancyId)}`)
  },

  listFavorites() {
    return api.get<{ vacancies: Vacancy[] }>('/api/vacancies/favorites')
  },
}

export interface UnifiedRecommendations {
  vacancies: VacancyWithScore[]
  freelance_tasks: Array<{ id: string; title: string; category: string; budget_kzt: number; match_score: number }>
  hackathons: Array<{ id: string; title: string; theme: string; prize_pool_kzt: number; match_score: number }>
}

export const matchingApi = {
  getRecommendations() {
    return api.get<UnifiedRecommendations>('/api/match/recommendations')
  },

  getRecommendationsVacanciesOnly() {
    return api.get<VacancyWithScore[]>('/api/match/recommendations?format=vacancies_only')
  },

  getCandidatesForVacancy(vacancyId: string) {
    return api.get<import('../types/matching').CandidateResponse[]>(
      `/api/match/vacancy?id=${encodeURIComponent(vacancyId)}`
    )
  },
}
