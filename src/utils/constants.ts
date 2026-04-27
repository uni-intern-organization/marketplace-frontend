/**
 * Базовый URL без суффикса `/api`: все запросы в клиенте идут как `/api/...`.
 * Если в .env указали `.../api`, убираем хвост — иначе получится `/api/api/...` и 404.
 *
 * В dev без VITE_API_URL используем пустую строку → запросы на тот же origin (5173),
 * Vite proxy пересылает `/api` на backend (vite.config.ts). Так не нужно гадать с портом/CORS.
 */
function normalizeApiBaseUrl(raw: string | undefined): string {
  const devFallback = ''
  const prodFallback = 'http://localhost:8080'
  if (raw == null || raw.trim() === '') {
    return import.meta.env.DEV ? devFallback : prodFallback
  }
  let base = raw.trim().replace(/\/+$/, '')
  if (base.endsWith('/api')) {
    base = base.slice(0, -4).replace(/\/+$/, '')
  }
  return base || (import.meta.env.DEV ? devFallback : prodFallback)
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL)

export const ROLES = ['student', 'recruiter', 'admin'] as const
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
