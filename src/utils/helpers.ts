import { EMPLOYMENT_TYPE_LABELS } from './constants'
import { parseSkills } from './skills'

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

export function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export { parseSkills } from './skills'

/** Имя для карточки кандидата из email, если ФИО недоступно */
export function displayNameFromEmail(email: string): string {
  const local = (email.split('@')[0] ?? email).trim()
  if (!local) return email
  return local
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

/** Максимум баллов совпадения (как на бэкенде: навыки + локация + занятость + опыт) */
export function computeMatchScoreMax(requiredSkills: string): number {
  const skillCount = parseSkills(requiredSkills).length
  return Math.max(20, skillCount * 10 + 15)
}

/** Склонение «кандидат» для ru/kk/en */
export function formatCandidateCount(count: number, locale: string): string {
  if (locale === 'en') {
    return count === 1 ? `${count} candidate` : `${count} candidates`
  }
  const n = Math.abs(count) % 100
  const n1 = n % 10
  const word =
    locale === 'kk'
      ? n1 === 1
        ? 'кандидат'
        : n1 >= 2 && n1 <= 4 && (n < 10 || n >= 20)
          ? 'кандидат'
          : 'кандидат'
      : n1 === 1 && n !== 11
        ? 'кандидат'
        : n1 >= 2 && n1 <= 4 && (n < 10 || n >= 20)
          ? 'кандидата'
          : 'кандидатов'
  return `${count} ${word}`
}

export function joinSkills(skills: string[]): string {
  return skills.filter(Boolean).join(', ')
}

export function getEmploymentTypeLabel(type: string): string {
  return EMPLOYMENT_TYPE_LABELS[type] ?? type
}

/** Локализует формат занятости/доступности (remote/hybrid/onsite/online) через t('employment.*'). */
export function getAvailabilityLabel(raw: string, t: (key: string) => string): string {
  if (!raw) return ''
  const val = raw.trim().toLowerCase()

  let key: 'remote' | 'hybrid' | 'onsite' | null = null

  if (['remote', 'online', 'онлайн', 'қашықтан', 'удалённая работа', 'удаленная работа'].some((x) => val.includes(x))) {
    key = 'remote'
  } else if (['hybrid', 'гибрид', 'гибридный', 'аралас', 'гибридный формат'].some((x) => val.includes(x))) {
    key = 'hybrid'
  } else if (['onsite', 'office', 'офис', 'в офисе', 'кеңседе'].some((x) => val.includes(x))) {
    key = 'onsite'
  }

  if (key) return t(`employment.${key}`)

  if (val.includes('полная') || val.includes('full')) return t('employment.fullTime')
  if (val.includes('частич') || val.includes('part')) return t('employment.partTime')

  return raw.trim()
}

/** Несколько форматов работы в одной строке → отдельные подписи */
export function parseAvailabilityList(raw: string, t: (key: string) => string): string[] {
  const trimmed = raw.trim()
  if (!trimmed) return []

  if (/[,;|]/.test(trimmed)) {
    return trimmed
      .split(/[,;|]/)
      .map((p) => getAvailabilityLabel(p.trim(), t))
      .filter(Boolean)
  }

  const phrases: { pattern: string; label?: string }[] = [
    { pattern: 'Полная занятость', label: 'employment.fullTime' },
    { pattern: 'Частичная занятость', label: 'employment.partTime' },
    { pattern: 'Гибридный формат' },
    { pattern: 'Удалённая работа' },
    { pattern: 'Удаленная работа' },
    { pattern: 'full-time' },
    { pattern: 'part-time' },
    { pattern: 'remote' },
    { pattern: 'hybrid' },
    { pattern: 'onsite' },
  ]

  const found: string[] = []
  let remaining = trimmed
  for (const { pattern, label } of phrases.sort((a, b) => b.pattern.length - a.pattern.length)) {
    if (remaining.includes(pattern)) {
      found.push(label ? t(label) : getAvailabilityLabel(pattern, t))
      remaining = remaining.replace(pattern, ' ').trim()
    }
  }

  if (found.length > 0) return dedupeLabels(found)

  const single = getAvailabilityLabel(trimmed, t)
  return single ? [single] : []
}

function dedupeLabels(items: string[]): string[] {
  return [...new Set(items)]
}

const PHONE_PREFIX = '+7'

/** Из строки (с API или ввода) извлекает только цифры и приводит к 7 + до 10 цифр (всего до 11). */
function getPhoneDigits(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 0) return ''
  const withSeven =
    digits[0] === '8' ? '7' + digits.slice(1) : digits[0] === '7' ? digits : '7' + digits
  return withSeven.slice(0, 11)
}

/** Формат отображения: +7 XXX XXX XX XX */
export function formatPhoneDisplay(value: string): string {
  const d = getPhoneDigits(value)
  if (d.length <= 1) return PHONE_PREFIX + (d ? ' ' : '')
  const rest = d.slice(1)
  const parts = [
    rest.slice(0, 3),
    rest.slice(3, 6),
    rest.slice(6, 8),
    rest.slice(8, 10),
  ].filter(Boolean)
  return PHONE_PREFIX + ' ' + parts.join(' ')
}

/** При вводе: оставляет только цифры и форматирует в +7 XXX XXX XX XX (макс. 10 цифр после 7). */
export function formatPhoneInput(raw: string): string {
  const d = getPhoneDigits(raw)
  return formatPhoneDisplay(d)
}

/** Для отправки на API: строка в виде +77XXXXXXXXX (11 символов). */
export function getPhoneForApi(displayValue: string): string {
  const d = getPhoneDigits(displayValue)
  if (d.length < 11) return ''
  return PHONE_PREFIX + d.slice(1)
}
