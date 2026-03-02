import { api } from './client'
import type { AuthResponse, LoginCredentials, RegisterCredentials } from '../types'

export const authApi = {
  login(data: LoginCredentials) {
    return api.post<AuthResponse>('/api/auth/login', data)
  },

  register(data: RegisterCredentials) {
    return api.post<AuthResponse>('/api/auth/register', data)
  },

  getMe() {
    return api.get<import('../types/profile').MeResponse>('/api/me')
  },
}
