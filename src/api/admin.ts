import { api } from './client'
import type { AdminDashboard, AdminUser, AuditEntry, Withdrawal } from '../types/platform'

export const adminApi = {
  getDashboard() {
    return api.get<AdminDashboard>('/api/admin/dashboard')
  },

  listUsers(q?: string) {
    const query = q ? `?q=${encodeURIComponent(q)}` : ''
    return api.get<{ users: AdminUser[] }>(`/api/admin/users${query}`)
  },

  patchUser(id: string, data: { role?: string; is_blocked?: boolean }) {
    return api.patch<{ status: string }>(`/api/admin/users?id=${encodeURIComponent(id)}`, data)
  },

  getAuditLog(offset = 0) {
    return api.get<{ entries: AuditEntry[] }>(`/api/admin/audit-log?offset=${offset}`)
  },

  listWithdrawals(status?: string) {
    const q = status ? `?status=${encodeURIComponent(status)}` : ''
    return api.get<{ withdrawals: Withdrawal[] }>(`/api/admin/withdrawals${q}`)
  },

  processWithdrawal(id: string, approve: boolean) {
    return api.patch<{ status: string }>(`/api/admin/withdrawals?id=${encodeURIComponent(id)}`, { approve })
  },

  listTransactions() {
    return api.get<AdminFinancesResponse>('/api/admin/transactions')
  },

  listVerifications(status?: string) {
    const q = status ? `?status=${encodeURIComponent(status)}` : ''
    return api.get<{ verifications: RecruiterVerificationAdmin[] }>(`/api/admin/verifications${q}`)
  },

  reviewVerification(recruiterId: string, status: string, comment?: string) {
    return api.patch<{ status: string }>(
      `/api/admin/verifications?recruiter_id=${encodeURIComponent(recruiterId)}`,
      { status, comment },
    )
  },

  patchTariff(data: { basic_kzt: number; standard_kzt: number; premium_kzt: number }) {
    return api.patch<{ status: string }>('/api/admin/tariffs', data)
  },

  resetUserPassword(userId: string, newPassword: string) {
    return api.post<{ status: string }>(`/api/admin/users/reset-password?id=${encodeURIComponent(userId)}`, {
      new_password: newPassword,
    })
  },

  grantSubscription(
    recruiterId: string,
    data: {
      plan: string
      starts_at: string
      ends_at: string
      reason: string
      payment_method?: string
      amount_kzt?: number
      months?: number
    },
  ) {
    return api.post<{ status: string }>(
      `/api/admin/subscriptions/grant?recruiter_id=${encodeURIComponent(recruiterId)}`,
      data,
    )
  },

  getLoginAttempts(params: { ip?: string; email?: string }) {
    const q = new URLSearchParams()
    if (params.ip) q.set('ip', params.ip)
    if (params.email) q.set('email', params.email)
    const suffix = q.toString() ? `?${q}` : ''
    return api.get<{ attempts: LoginAttempt[] }>(`/api/admin/login-attempts${suffix}`)
  },

  getRelatedUsers(userId: string) {
    return api.get<{ related: RelatedUser[]; active_vacancies: number }>(
      `/api/admin/users/related?user_id=${encodeURIComponent(userId)}`,
    )
  },

  enforceUser(data: EnforceUserRequest) {
    return api.post<{ status: string }>('/api/admin/users/enforce', data)
  },

  getAnalytics(from?: string, to?: string) {
    const q = new URLSearchParams()
    if (from) q.set('from', from)
    if (to) q.set('to', to)
    const suffix = q.toString() ? `?${q}` : ''
    return api.get<AdminAnalytics>(`/api/admin/analytics${suffix}`)
  },

  listStaffTasks(status = 'open') {
    return api.get<{ tasks: StaffTask[] }>(`/api/admin/staff-tasks?status=${encodeURIComponent(status)}`)
  },

  resolveStaffTask(id: string, resolution: string) {
    return api.patch<{ status: string }>(`/api/admin/staff-tasks?id=${encodeURIComponent(id)}`, { resolution })
  },

  getSettings(key = 'platform') {
    return api.get<{ key: string; value: Record<string, unknown> }>(`/api/admin/settings?key=${encodeURIComponent(key)}`)
  },

  patchSettings(value: Record<string, unknown>, key = 'platform') {
    return api.patch<{ status: string }>(`/api/admin/settings?key=${encodeURIComponent(key)}`, { value })
  },

  listEscalatedComplaints() {
    return api.get<{ complaints: import('./moderation').UserComplaint[] }>('/api/admin/complaints?status=escalated')
  },
}

export interface StaffTask {
  id: string
  created_by: string
  title: string
  description: string
  entity_type?: string
  entity_id?: string
  status: string
  resolution?: string
  created_at: string
}

export interface AdminFinanceSummary {
  pending_withdrawals?: number
  pending_payments?: number
  completed_payments_month?: number
  monthly_revenue_kzt?: number
}

export interface AdminTransaction {
  id: string
  recruiter_id: string
  amount_kzt: number
  purpose: string
  status: string
  provider?: string
  payment_method?: string
  plan?: string
  plan_name?: string
  type?: string
  description?: string
  manually_activated?: boolean
  created_at: string
  completed_at?: string
}

export interface LoginAttempt {
  email: string
  ip_address: string
  success: boolean
  created_at: string
  user_id?: string
}

export interface RelatedUser {
  id: string
  email: string
  role: string
  is_blocked: boolean
  match_reason: string
}

export interface EnforceUserRequest {
  primary_user_id: string
  block_user_ids: string[]
  archive_vacancy_recruiter_ids: string[]
  warning_user_id: string
  warning_message: string
  reason: string
  staff_task_id?: string
}

export interface AdminAnalytics {
  period: { from: string; to: string }
  students: {
    new_count: number
    prev_period_count: number
    growth_percent: number
    by_source: { source: string; count: number }[]
  }
  paid_recruiters: {
    current_count: number
    prev_period_count: number
    change_percent: number
    by_plan: { plan: string; count: number }[]
  }
  top_vacancies: { id: string; title: string; applications: number; city: string }[]
  city_activity: { city: string; students: number; applications: number; active_vacancies: number }[]
  revenue: { total_kzt: number; subscriptions_kzt: number }
}

export interface AdminFinancesResponse {
  transactions: AdminTransaction[]
  escrow_held_kzt: number
  summary?: AdminFinanceSummary
}

export interface RecruiterVerificationAdmin {
  id: string
  recruiter_id: string
  bin: string
  status: string
  comment?: string
  document_key?: string
  created_at: string
}
