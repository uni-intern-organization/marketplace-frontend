import { isAxiosError } from 'axios'
import { publicApi } from './client'

export type CareerRagTop = {
  vacancy_id: string
  score: number
  content: string
}

/** Строка с кнопкой «открыть» в UI: open_path = /jobs/:id */
export type CareerRagVacancyCard = {
  vacancy_id: string
  title: string
  company_name: string
  employment_type?: string
  location?: string
  match_percent: number
  match_score_100?: number
  combined_score?: number
  matched_skills?: string[]
  missing_skills?: string[]
  learn_next?: string[]
  fit_summary?: string
  open_path: string
}

export type CareerRagResponse = {
  narrative: string
  vacancy_ids: string[]
  retrieval_top?: CareerRagTop[]
  vacancy_cards?: CareerRagVacancyCard[]
  error?: string
}

/**
 * RAG: backend embeds resume, searches indexed vacancy chunks, then LLM returns narrative + ids.
 * Public POST (no JWT).
 */
export async function postCareerRag(text: string): Promise<CareerRagResponse> {
  try {
    const { data } = await publicApi.post<CareerRagResponse>('/api/career/rag', { text })
    return data
  } catch (e) {
    if (isAxiosError(e) && e.response?.data && typeof e.response.data === 'object' && e.response.data !== null) {
      return e.response.data as CareerRagResponse
    }
    throw e
  }
}
