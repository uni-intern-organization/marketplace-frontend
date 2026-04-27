import { api, publicApi } from './client'
import type { VacancyReview } from '../types/community'

/** Ответ бэкенда (см. docs/VERIFIED_VACANCY_REVIEWS.md) */
export interface VacancyReviewResponse {
  id: string
  vacancy_id: string
  author_user_id: string
  author_name: string
  author_role: 'student' | 'recruiter'
  text: string
  created_at: string
}

export function mapVacancyReviewResponse(r: VacancyReviewResponse): VacancyReview {
  return {
    id: r.id,
    vacancyId: r.vacancy_id,
    authorUserId: r.author_user_id,
    authorName: r.author_name,
    authorRole: r.author_role,
    text: r.text,
    createdAt: r.created_at,
  }
}

/** Код ошибки в поле `error` JSON при отсутствии верифицированной стажировки */
export const INTERNSHIP_REVIEW_NOT_VERIFIED_CODE = 'INTERNSHIP_NOT_VERIFIED'

export function isInternshipNotVerifiedMessage(message: string): boolean {
  if (!message) return false
  if (message === INTERNSHIP_REVIEW_NOT_VERIFIED_CODE) return true
  const lower = message.toLowerCase()
  // RU / EN тексты ошибки с бэкенда или локализованные варианты
  if (message.includes('не проходили стажировку')) return true
  if (lower.includes('completed an internship at this company')) return true
  if (lower.includes('internship_not_verified')) return true
  return false
}

export const vacancyReviewsApi = {
  listByVacancy(vacancyId: string) {
    return publicApi
      .get<VacancyReviewResponse[]>(
        `/api/vacancy-reviews?vacancy_id=${encodeURIComponent(vacancyId)}`,
      )
      .then(({ data }) => data.map(mapVacancyReviewResponse))
  },

  create(vacancyId: string, text: string) {
    return api
      .post<VacancyReviewResponse>('/api/vacancy-reviews', {
        vacancy_id: vacancyId,
        text,
      })
      .then(({ data }) => mapVacancyReviewResponse(data))
  },
}
