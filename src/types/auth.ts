export type Role = 'student' | 'recruiter' | 'moderator' | 'admin'

export interface User {
  id: string
  email: string
  role: Role
}

export interface AuthResponse {
  token: string
  refresh_token?: string
  user?: User
  requires_2fa?: boolean
}

export interface TwoFASetupResponse {
  secret: string
  otpauth_url: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials extends LoginCredentials {
  role: Role
}
