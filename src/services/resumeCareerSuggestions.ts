/**
 * Подбор направлений по тексту резюме.
 * 1) Если задан VITE_CAREER_AI_API_URL — POST { text } → { suggestions: { id, score?, keywords? }[] }
 * 2) Иначе — локальная эвристика по ключевым словам (RU/EN).
 */

export type CareerProfessionId =
  | 'frontend'
  | 'backend'
  | 'fullstack'
  | 'mobile'
  | 'data'
  | 'ml'
  | 'devops'
  | 'qa'
  | 'security'
  | 'product'
  | 'design'
  | 'marketing'
  | 'ba'
  | 'hr'
  | 'finance'

export interface CareerSuggestionResult {
  id: CareerProfessionId
  score: number
  matchedKeywords: string[]
}

const RULES: { id: CareerProfessionId; keys: string[] }[] = [
  {
    id: 'frontend',
    keys: [
      'react',
      'vue',
      'angular',
      'svelte',
      'next.js',
      'nextjs',
      'nuxt',
      'javascript',
      'typescript',
      'html',
      'css',
      'sass',
      'scss',
      'tailwind',
      'webpack',
      'vite',
      'redux',
      'фронт',
      'фронтенд',
      'верстк',
      'вёрстк',
      'ui',
      'ux',
      'spa',
    ],
  },
  {
    id: 'backend',
    keys: [
      'backend',
      'бэкенд',
      'бекенд',
      'api',
      'rest',
      'graphql',
      'node',
      'nodejs',
      'express',
      'nestjs',
      'django',
      'flask',
      'fastapi',
      'spring',
      'java',
      'kotlin',
      'go',
      'golang',
      '.net',
      'aspnet',
      'php',
      'laravel',
      'ruby',
      'rails',
      'microservice',
      'kafka',
      'rabbitmq',
    ],
  },
  {
    id: 'fullstack',
    keys: ['fullstack', 'full-stack', 'full stack', 'фулстек', 'фуллстек', 'mern', 'mean'],
  },
  {
    id: 'mobile',
    keys: [
      'mobile',
      'мобил',
      'ios',
      'android',
      'swift',
      'kotlin',
      'flutter',
      'react native',
      'xamarin',
    ],
  },
  {
    id: 'data',
    keys: [
      'data engineer',
      'data engineering',
      'etl',
      'dbt',
      'warehouse',
      'sql',
      'postgresql',
      'postgres',
      'mongodb',
      'bigquery',
      'spark',
      'airflow',
      'аналитик данных',
      'инженер данных',
    ],
  },
  {
    id: 'ml',
    keys: [
      'machine learning',
      'deep learning',
      'neural',
      'pytorch',
      'tensorflow',
      'keras',
      'nlp',
      'computer vision',
      'ml ',
      ' ml',
      'data science',
      'машинное обучение',
      'нейросет',
    ],
  },
  {
    id: 'devops',
    keys: [
      'devops',
      'sre',
      'kubernetes',
      'k8s',
      'docker',
      'terraform',
      'ansible',
      'jenkins',
      'ci/cd',
      'github actions',
      'aws',
      'azure',
      'gcp',
      'cloud',
      'linux',
      'bash',
    ],
  },
  {
    id: 'qa',
    keys: [
      'qa',
      'quality',
      'тестиров',
      'test engineer',
      'automation test',
      'selenium',
      'cypress',
      'playwright',
      'junit',
      'pytest',
    ],
  },
  {
    id: 'security',
    keys: [
      'security',
      'cyber',
      'infosec',
      'pentest',
      'безопасност',
      'кибер',
      'soc',
      'siem',
    ],
  },
  {
    id: 'product',
    keys: [
      'product manager',
      'product owner',
      'продакт',
      'продактор',
      'roadmap',
      'prd',
      'mvp',
    ],
  },
  {
    id: 'design',
    keys: [
      'figma',
      'sketch',
      'ui designer',
      'ux designer',
      'дизайн',
      'макет',
      'прототип',
      'illustrator',
      'photoshop',
    ],
  },
  {
    id: 'marketing',
    keys: [
      'marketing',
      'smm',
      'seo',
      'sem',
      'таргет',
      'реклам',
      'контент',
      'маркетинг',
      'growth',
    ],
  },
  {
    id: 'ba',
    keys: [
      'business analyst',
      'systems analyst',
      'бизнес-аналитик',
      'системный аналитик',
      'требования',
      'user story',
      'use case',
    ],
  },
  {
    id: 'hr',
    keys: [
      'hr ',
      ' hr',
      'recruiter',
      'рекрутер',
      'персонал',
      'talent',
      'подбор',
    ],
  },
  {
    id: 'finance',
    keys: [
      'finance',
      'accounting',
      'бухгалт',
      'финанс',
      'excel',
      '1c',
      '1с',
      'audit',
    ],
  },
]

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim()
}

function scoreProfession(id: CareerProfessionId, haystack: string): { score: number; matched: string[] } {
  const rule = RULES.find((r) => r.id === id)
  if (!rule) return { score: 0, matched: [] }
  const matched: string[] = []
  let score = 0
  for (const key of rule.keys) {
    const k = key.toLowerCase()
    if (haystack.includes(k)) {
      matched.push(key)
      score += k.length >= 6 ? 3 : 2
    }
  }
  return { score, matched: [...new Set(matched)].slice(0, 8) }
}

function localSuggest(text: string): CareerSuggestionResult[] {
  const hay = normalize(text)
  if (hay.length < 15) return []

  const scored = RULES.map(({ id }) => {
    const { score, matched } = scoreProfession(id, hay)
    return { id, score, matchedKeywords: matched }
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)

  const dedup = scored.slice(0, 8)

  if (dedup.length > 0) return dedup

  /* Нет явных совпадений — мягкие направления для старта карьеры */
  const fallback: CareerProfessionId[] = ['product', 'marketing', 'ba', 'qa', 'data']
  return fallback.map((id) => ({ id, score: 0, matchedKeywords: [] }))
}

async function apiSuggest(text: string): Promise<CareerSuggestionResult[] | null> {
  /** Полный URL эндпоинта POST (например https://api.example.com/career/suggest) */
  const url = (import.meta.env.VITE_CAREER_AI_API_URL as string | undefined)?.trim()
  if (!url) return null
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      suggestions?: { id: string; score?: number; keywords?: string[] }[]
    }
    const raw = data.suggestions
    if (!Array.isArray(raw) || raw.length === 0) return null
    const allowed = new Set(RULES.map((r) => r.id))
    return raw
      .map((s) => ({
        id: s.id as CareerProfessionId,
        score: typeof s.score === 'number' ? s.score : 1,
        matchedKeywords: Array.isArray(s.keywords) ? s.keywords : [],
      }))
      .filter((s) => allowed.has(s.id))
      .slice(0, 10)
  } catch {
    return null
  }
}

export async function suggestCareersFromResume(text: string): Promise<{
  source: 'api' | 'local'
  suggestions: CareerSuggestionResult[]
}> {
  const trimmed = text.trim()
  if (trimmed.length < 15) {
    return { source: 'local', suggestions: [] }
  }

  const fromApi = await apiSuggest(trimmed)
  if (fromApi && fromApi.length > 0) {
    return { source: 'api', suggestions: fromApi }
  }

  return { source: 'local', suggestions: localSuggest(trimmed) }
}
