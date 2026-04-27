/**
 * Сопоставление текста резюме с вакансиями из ответа API (данные БД), без выдуманных позиций.
 * Интеллект-слой: относительный балл 0–100 и пробелы по required_skills (как careerintel на бэкенде).
 */
import type { Vacancy } from '../types'
import { parseSkills } from '../utils/helpers'

export interface VacancyResumeMatch {
  vacancy: Vacancy
  score: number
  /** Относительно лучшего результата в текущей выборке */
  score100: number
  matchedTerms: string[]
  missingSkills: string[]
  learnNext: string[]
}

const MIN_SCORE = 5
const LEARN_NEXT_CAP = 8

function norm(s: string): string {
  return s.toLowerCase().replace(/\s+/g, ' ').trim()
}

/** Сравнение токенов required_skills с «соломиной» резюме (подстрока), как SkillGap на Go. */
function skillGap(requiredSkills: string, haystackLower: string): { matched: string[]; missing: string[] } {
  const tokens = parseSkills(requiredSkills)
    .map((x) => x.trim())
    .filter(Boolean)
  const matched: string[] = []
  const found = new Set<string>()
  for (const tok of tokens) {
    const tl = tok.toLowerCase()
    if (tl === '') continue
    if (haystackLower.includes(tl)) {
      matched.push(tok)
      found.add(tl)
    }
  }
  const missing: string[] = []
  for (const tok of tokens) {
    const tl = tok.toLowerCase()
    if (tl === '') continue
    if (!found.has(tl)) missing.push(tok)
  }
  return { matched, missing }
}

function score0to100Relative(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0
  const p = Math.floor((100 * score) / maxScore)
  return Math.min(100, Math.max(0, p))
}

export function rankVacanciesByResume(resumeText: string, vacancies: Vacancy[]): VacancyResumeMatch[] {
  const r = norm(resumeText)
  if (r.length < 10) return []

  type Row = Omit<VacancyResumeMatch, 'score100'>
  const rows: Row[] = []

  for (const v of vacancies) {
    const matched = new Set<string>()
    let score = 0

    const { matched: gapMatched, missing } = skillGap(v.required_skills || '', r)
    for (const m of gapMatched) matched.add(m)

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
      const matchedTerms = [...matched].slice(0, 12)
      const learnNext = missing.slice(0, LEARN_NEXT_CAP)
      rows.push({
        vacancy: v,
        score,
        matchedTerms,
        missingSkills: missing,
        learnNext,
      })
    }
  }

  rows.sort((a, b) => b.score - a.score)
  const top = rows.slice(0, 20)
  const maxScore = top.length > 0 ? top[0].score : 0

  return top.map((row) => ({
    ...row,
    score100: score0to100Relative(row.score, maxScore),
  }))
}
