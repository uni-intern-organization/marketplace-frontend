/**
 * Сопоставление текста резюме с вакансиями из ответа API (данные БД), без выдуманных позиций.
 */
import type { Vacancy } from '../types'
import { parseSkills } from '../utils/helpers'

export interface VacancyResumeMatch {
  vacancy: Vacancy
  score: number
  matchedTerms: string[]
}

const MIN_SCORE = 5

function norm(s: string): string {
  return s.toLowerCase().replace(/\s+/g, ' ').trim()
}

export function rankVacanciesByResume(resumeText: string, vacancies: Vacancy[]): VacancyResumeMatch[] {
  const r = norm(resumeText)
  if (r.length < 10) return []

  const out: VacancyResumeMatch[] = []

  for (const v of vacancies) {
    const matched = new Set<string>()
    let score = 0

    for (const skill of parseSkills(v.required_skills)) {
      const s = skill.trim().toLowerCase()
      if (s.length < 2) continue
      if (r.includes(s)) {
        matched.add(skill.trim())
        score += 8
      }
    }

    const title = norm(v.title || '')
    const desc = norm((v.description || '').slice(0, 4000))
    const resumeWords = [...new Set(r.split(/[\s,.;:!?()[\]«»"'/\\]+/).filter((w) => w.length >= 3))]

    for (const w of resumeWords) {
      if (w.length < 3) continue
      if (title.includes(w)) {
        matched.add(w)
        score += 3
      } else if (desc.includes(w)) {
        score += 1
      }
    }

    if (score >= MIN_SCORE) {
      out.push({
        vacancy: v,
        score,
        matchedTerms: [...matched].slice(0, 10),
      })
    }
  }

  return out.sort((a, b) => b.score - a.score).slice(0, 20)
}
