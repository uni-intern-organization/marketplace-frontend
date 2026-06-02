import { api } from './client'
import type { WalletMe, WalletTransaction } from '../types/platform'

export const walletApi = {
  getMe() {
    return api.get<WalletMe>('/api/wallet/me')
  },

  getTransactions(limit = 50) {
    return api.get<{ transactions: WalletTransaction[] }>(`/api/wallet/transactions?limit=${limit}`)
  },

  withdraw(amount_kzt: number, card_last4: string) {
    return api.post<{ id: string; status: string }>('/api/wallet/withdraw', { amount_kzt, card_last4 })
  },
}
