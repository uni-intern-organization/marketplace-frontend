import type { Role } from './auth'

/** Редакционные материалы JumpY; пользовательские — student | recruiter */
export type BlogAuthorKind = 'editorial' | Role

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  /** Обложка: data URL (jpeg) или https — опционально */
  cover_image?: string | null
  authorUserId: string | null
  authorName: string
  authorRole: BlogAuthorKind
  createdAt: string
  updatedAt: string
}

/** Отзыв о стажировке по вакансии (источник — GET/POST /api/vacancy-reviews) */
export interface VacancyReview {
  id: string
  vacancyId: string
  authorUserId: string
  authorName: string
  authorRole: 'student' | 'recruiter'
  text: string
  createdAt: string
}
