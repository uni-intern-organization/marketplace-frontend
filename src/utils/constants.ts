/** В dev пустая строка = тот же origin (Vite), запросы к `/api` идут через proxy в vite.config — меньше проблем с CORS. */
export const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() ||
  (import.meta.env.DEV ? 'https://marketplace-backend-pien.onrender.com' : 'https://marketplace-backend-pien.onrender.com')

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
