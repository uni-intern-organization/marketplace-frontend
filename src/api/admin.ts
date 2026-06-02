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
    return api.get<{ transactions: AdminTransaction[]; escrow_held_kzt: number }>('/api/admin/transactions')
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
}

export interface AdminTransaction {
  id: string
  type: string
  amount_kzt: number
  description?: string
  created_at: string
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
