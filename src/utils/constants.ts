/**
 * Базовый URL API.
 * - Dev без VITE_API_URL: '' → запросы на localhost:5173, Vite проксирует /api и /health на :8080 (см. vite.config.ts).
 * - Production: VITE_API_URL или fallback на деплой Render.
 * Не указывайте Render в dev, если бэкенд запущен локально — там нет новых маршрутов (фриланс, хакатоны).
 */
export const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() ??
  (import.meta.env.DEV ? '' : 'https://marketplace-backend-pien.onrender.com')

export const ROLES = ['student', 'recruiter', 'moderator', 'admin'] as const
export type Role = (typeof ROLES)[number]

export const EMPLOYMENT_TYPES = ['remote', 'hybrid', 'onsite'] as const
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number]

/** Русские подписи для типов занятости (значения для API остаются на английском) */
export const EMPLOYMENT_TYPE_LABELS: Record<string, string> = {
  remote: 'Удалённо',
  hybrid: 'Гибрид',
  onsite: 'В офисе',
}

export const APPLICATION_STATUSES = ['pending', 'viewed', 'accepted', 'rejected'] as const
export const INVITATION_STATUSES = ['pending', 'accepted', 'declined'] as const

export const STORAGE_TOKEN_KEY = 'marketplace_token'
export const STORAGE_REFRESH_KEY = 'marketplace_refresh_token'

export const PAGE_SIZE = 20

export const VISIBILITY_OPTIONS = ['public', 'private', 'recruiters_only'] as const
export type ProfileVisibility = (typeof VISIBILITY_OPTIONS)[number]

/** Города Казахстана для выбора локации */
export const CITIES_KZ = [
  'Алматы',
  'Астана',
  'Шымкент',
  'Караганда',
  'Актобе',
  'Тараз',
  'Павлодар',
  'Усть-Каменогорск',
  'Семей',
  'Атырау',
  'Костанай',
  'Кызылорда',
  'Уральск',
  'Петропавловск',
  'Актау',
  'Темиртау',
  'Туркестан',
  'Кокшетау',
  'Талдыкорган',
  'Экибастуз',
  'Риддер',
  'Жанаозен',
  'Балхаш',
  'Сарань',
  'Капшагай',
  'Щучинск',
  'Степногорск',
  'Жанатас',
  'Кандыагаш',
  'Сатыбаев',
  'Кульсары',
  'Рудный',
  'Аркалык',
  'Аральск',
  'Байконур',
  'Курчатов',
  'Приозёрск',
] as const
