import { api } from './client'
import type { PortfolioResponse } from '../types/hackathon'

export const portfolioApi = {
  get(studentId: string) {
    return api.get<PortfolioResponse>(`/api/students/${studentId}/portfolio`)
  },
}
