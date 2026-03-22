import { EMPLOYMENT_TYPE_LABELS } from './constants'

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

export function parseSkills(skills: string): string[] {
  if (!skills || typeof skills !== 'string') return []
  return skills
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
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

  if (['remote', 'online', 'онлайн', 'қашықтан'].includes(val)) {
    key = 'remote'
  } else if (['hybrid', 'гибрид', 'гибридный', 'аралас'].includes(val)) {
    key = 'hybrid'
  } else if (['onsite', 'office', 'офис', 'в офисе', 'кеңседе'].includes(val)) {
    key = 'onsite'
  }

  return key ? t(`employment.${key}`) : raw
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
