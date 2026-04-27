import type { MeResponse } from '../types/profile'
import type { Role } from '../types/auth'

/** Имя для подписи в блоге/отзывах */
export function getCommunityAuthorName(
  profile: MeResponse['profile'] | null | undefined,
  role: Role | null,
  email: string | null | undefined
): string {
  if (role === 'student' && profile && 'full_name' in profile && profile.full_name?.trim()) {
    return profile.full_name.trim()
  }
  if (role === 'recruiter' && profile) {
    if ('company_name' in profile && profile.company_name?.trim()) return profile.company_name.trim()
    if ('full_name' in profile && profile.full_name?.trim()) return profile.full_name.trim()
  }
  const local = email?.split('@')[0]
  return local?.trim() || 'Автор'
}
