export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081'

export const ROLES = ['student', 'recruiter', 'admin'] as const
export type Role = (typeof ROLES)[number]

export const EMPLOYMENT_TYPES = ['remote', 'hybrid', 'onsite'] as const
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number]

export const APPLICATION_STATUSES = ['pending', 'viewed', 'accepted', 'rejected'] as const
export const INVITATION_STATUSES = ['pending', 'accepted', 'declined'] as const

export const STORAGE_TOKEN_KEY = 'marketplace_token'
