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
