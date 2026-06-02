import { api } from './client'

export const aiApi = {
  careerChat(message: string, context?: string) {
    return api.post<{ reply: string }>('/api/ai/career-chat', { message, context })
  },

  coverLetter(profile: string, vacancy: string) {
    return api.post<{ cover_letter: string }>('/api/ai/cover-letter', { profile, vacancy })
  },

  analyzeResume(resume_text: string) {
    return api.post<{ analysis: string }>('/api/ai/analyze-resume', { resume_text })
  },

  interviewPrep(vacancy: string, company: string) {
    return api.post<{ prep: string }>('/api/ai/interview-prep', { vacancy, company })
  },

  improveVacancy(title: string, description: string) {
    return api.post<{ suggestions: string }>('/api/ai/improve-vacancy', { title, description })
  },

  recommendations() {
    return api.get<import('./vacancies').UnifiedRecommendations>('/api/match/recommendations')
  },

  suggestCandidates(vacancyId: string) {
    return api.post<{ suggestions: string; candidates?: import('../types/matching').CandidateResponse[] }>(
      '/api/ai/suggest-candidates',
      { vacancy_id: vacancyId },
    )
  },
}
