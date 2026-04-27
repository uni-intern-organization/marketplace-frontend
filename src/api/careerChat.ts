import { api } from './client'

export type CareerChatVacancy = {
  vacancy_id: string
  title: string
  company_name: string
  employment_type?: string
  location?: string
  match_percent: number
  match_score: number
  /** Тот же смысл, что match_percent — 0–100 относительно лучшего в выборке */
  match_score_100?: number
  matched_skills?: string[]
  missing_skills?: string[]
  learn_next?: string[]
  /** Коротко: почему подходит / ограничения */
  fit_summary?: string
  open_path: string
}

export type ChatTurn = {
  role: 'user' | 'assistant'
  content: string
  vacancies?: CareerChatVacancy[]
}

export type CareerChatRequest = {
  messages: ChatTurn[]
  vacancy_id?: string
}

export type CareerChatResponse = {
  reply: string
  vacancies?: CareerChatVacancy[]
}

export async function postCareerChat(body: CareerChatRequest): Promise<CareerChatResponse> {
  const payload: CareerChatRequest = {
    ...body,
    messages: body.messages.map(({ role, content }) => ({ role, content })),
  }
  const { data } = await api.post<CareerChatResponse>('/api/chat/career', payload)
  return data
}
