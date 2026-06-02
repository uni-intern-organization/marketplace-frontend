import { api, publicApi } from './client'
import type { AuthResponse, LoginCredentials, RegisterCredentials, TwoFASetupResponse } from '../types'

export const authApi = {
  login(data: LoginCredentials & { totp_code?: string }) {
    return publicApi.post<AuthResponse>('/api/auth/login', data)
  },

  register(data: RegisterCredentials) {
    return publicApi.post<AuthResponse>('/api/auth/register', data)
  },

  refresh(refresh_token: string) {
    return publicApi.post<AuthResponse>('/api/auth/refresh', { refresh_token })
  },

  logout(refresh_token?: string) {
    return api.post<{ status: string }>('/api/auth/logout', { refresh_token: refresh_token ?? '' })
  },

  forgotPassword(email: string) {
    return publicApi.post<{ status: string; message?: string }>('/api/auth/forgot-password', { email })
  },

  resetPassword(token: string, new_password: string) {
    return publicApi.post<{ status: string }>('/api/auth/reset-password', { token, new_password })
  },

  setup2FA() {
    return api.post<TwoFASetupResponse>('/api/auth/2fa/setup', {})
  },

  verify2FA(code: string) {
    return api.post<{ status: string }>('/api/auth/2fa/verify', { code })
  },

  getMe() {
    return api.get<import('../types/profile').MeResponse>('/api/me')
  },
}
