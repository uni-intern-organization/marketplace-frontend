export type Role = 'student' | 'recruiter' | 'admin'

export interface User {
  id: string
  email: string
  role: Role
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials extends LoginCredentials {
  role: Role
}
