import type { Role } from './auth'

export interface UserBrief {
  id: string
  email: string
  role: Role
}
