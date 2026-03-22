/**
 * Отзывы привязаны к vacancyId. Заменяемый слой под будущий REST API.
 */
import type { VacancyReview } from '../types/community'
import type { Role } from '../types/auth'

const STORAGE_KEY = 'jumpy_vacancy_reviews_v1'

export const VACANCY_REVIEWS_UPDATED = 'jumpy:vacancy-reviews-updated'

function notify() {
  try {
    window.dispatchEvent(new Event(VACANCY_REVIEWS_UPDATED))
  } catch {
    /* SSR */
  }
}

function readAll(): VacancyReview[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as VacancyReview[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeAll(items: VacancyReview[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  notify()
}

export const vacancyReviewsStore = {
  listByVacancy(vacancyId: string): VacancyReview[] {
    return readAll()
      .filter((r) => r.vacancyId === vacancyId)
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  },

  add(input: {
    vacancyId: string
    text: string
    authorUserId: string
    authorName: string
    authorRole: Role
  }): VacancyReview | null {
    if (input.authorRole !== 'student' && input.authorRole !== 'recruiter') return null
    const text = input.text.trim()
    if (text.length < 10) return null
    const item: VacancyReview = {
      id: crypto.randomUUID(),
      vacancyId: input.vacancyId,
      authorUserId: input.authorUserId,
      authorName: input.authorName.trim(),
      authorRole: input.authorRole,
      text: text.slice(0, 2000),
      createdAt: new Date().toISOString(),
    }
    writeAll([item, ...readAll()])
    return item
  },
}
