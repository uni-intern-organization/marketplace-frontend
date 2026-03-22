/**
 * Локальное хранилище статей блога (localStorage).
 * Контракт выделен под будущую замену на REST API без смены UI-слоя.
 */
import type { BlogPost } from '../types/community'

const POSTS_KEY = 'jumpy_community_posts_v1'

export const COMMUNITY_UPDATED_EVENT = 'jumpy:community-updated'

function notify() {
  try {
    window.dispatchEvent(new Event(COMMUNITY_UPDATED_EVENT))
  } catch {
    /* SSR */
  }
}

/** Сид для SEO: редакционные статьи (не редактируются пользователями) */
const SEED_POSTS: BlogPost[] = [
  {
    id: 'seed-jumpy-1',
    slug: 'kak-proyti-sobesedovanie-v-it-kompanii',
    title: 'Как пройти собеседование в IT-компании',
    excerpt:
      'Структура интервью, типичные этапы и как не «зависнуть» на live-coding. Краткий чек-лист перед встречей с рекрутером и техлидом.',
    body: `Собеседование в IT обычно состоит из нескольких этапов: знакомство с рекрутером, технический скрининг, основное техсобеседование и иногда финал с командой.

**Перед звонком:** перечитайте вакансию, подготовьте 2–3 вопроса о продукте и команде, проверьте микрофон и связь.

**На техчасти:** не бойтесь озвучивать ход мыслей. Если застряли — скажите, какие допущения делаете, и предложите упростить задачу.

**После:** короткое письмо благодарности не обязательно, но запоминается.`,
    authorUserId: null,
    authorName: 'JumpY',
    authorRole: 'editorial',
    cover_image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
    createdAt: '2025-02-01T09:00:00.000Z',
    updatedAt: '2025-02-01T09:00:00.000Z',
  },
  {
    id: 'seed-jumpy-2',
    slug: 'top-oshibok-v-rezyume-stazhirov',
    title: 'Топ ошибок в резюме на стажировку',
    excerpt:
      'Почему «пустое» резюме отсекают быстрее опечаток, как описывать pet-проекты и зачем указывать стек даже без коммерческого опыта.',
    body: `1. **Нет конкретики:** «знаю Python» хуже, чем «парсер на BeautifulSoup + выгрузка в CSV».

2. **Длинный нерелевантный текст:** одна страница с релевантным опытом лучше трёх с хобби без связи с ролью.

3. **Нет ссылок:** GitHub или портфолио для стажёра — сильный сигнал.

4. **Опечатки в стеке:** проверьте названия технологий (TypeScript, а не Typescript).

Соберите блок «Проекты» даже из учебных работ — это нормально для первой стажировки.`,
    authorUserId: null,
    authorName: 'JumpY',
    authorRole: 'editorial',
    cover_image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80',
    createdAt: '2025-02-08T11:00:00.000Z',
    updatedAt: '2025-02-08T11:00:00.000Z',
  },
  {
    id: 'seed-jumpy-3',
    slug: 'stazhirovka-stress-kak-spravitsya',
    title: 'Стажировка = стресс? Как справиться новичку',
    excerpt:
      'Перегруз, страх задавать вопросы и синдром самозванца — разбираемся, как выстроить ритм первых недель без выгорания.',
    body: `Нормально чувствовать неуверенность первые 2–4 недели. Ваша задача — **задавать вопросы до того, как застрянете на полдня**.

Договоритесь с ментором о формате: ежедневный 15-минутный синк или письменный чек-ин.

Фиксируйте маленькие победы в конце дня — это снижает тревожность и помогает видеть прогресс.

Если объём задач неясен — попросите приоритизацию: «Что критично к пятнице?»`,
    authorUserId: null,
    authorName: 'JumpY',
    authorRole: 'editorial',
    createdAt: '2025-02-15T14:30:00.000Z',
    updatedAt: '2025-02-15T14:30:00.000Z',
  },
]

function readPosts(): BlogPost[] {
  try {
    const raw = localStorage.getItem(POSTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as BlogPost[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writePosts(posts: BlogPost[]) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
  notify()
}

export function slugifyTitle(title: string): string {
  const t = title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\u0400-\u04FF-]/gi, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return t || 'statya'
}

function allSlugs(): Set<string> {
  const set = new Set<string>()
  SEED_POSTS.forEach((p) => set.add(p.slug))
  readPosts().forEach((p) => set.add(p.slug))
  return set
}

function uniqueSlug(base: string, excludeSlug?: string): string {
  const used = allSlugs()
  if (excludeSlug) used.delete(excludeSlug)
  let s = base || 'statya'
  let n = 0
  while (used.has(s)) {
    n += 1
    s = `${base}-${n}`
  }
  return s
}

export const communityStore = {
  listPosts(): BlogPost[] {
    const user = readPosts()
    const merged = [...SEED_POSTS, ...user]
    merged.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    return merged
  },

  getPostBySlug(slug: string): BlogPost | undefined {
    return this.listPosts().find((p) => p.slug === slug)
  },

  getPostById(id: string): BlogPost | undefined {
    return this.listPosts().find((p) => p.id === id)
  },

  createPost(input: {
    title: string
    excerpt: string
    body: string
    cover_image?: string | null
    authorUserId: string
    authorName: string
    authorRole: 'student' | 'recruiter'
  }): BlogPost {
    const now = new Date().toISOString()
    const base = slugifyTitle(input.title)
    const slug = uniqueSlug(base)
    const cover =
      input.cover_image != null && String(input.cover_image).trim() !== ''
        ? input.cover_image.trim()
        : null
    const post: BlogPost = {
      id: crypto.randomUUID(),
      slug,
      title: input.title.trim(),
      excerpt: input.excerpt.trim(),
      body: input.body.trim(),
      cover_image: cover,
      authorUserId: input.authorUserId,
      authorName: input.authorName.trim(),
      authorRole: input.authorRole,
      createdAt: now,
      updatedAt: now,
    }
    const next = [post, ...readPosts()]
    writePosts(next)
    return post
  },

  updatePost(
    id: string,
    editorUserId: string,
    patch: { title: string; excerpt: string; body: string; cover_image?: string | null }
  ): BlogPost | null {
    const posts = readPosts()
    const idx = posts.findIndex((p) => p.id === id)
    if (idx < 0) return null
    const cur = posts[idx]
    if (cur.authorUserId !== editorUserId) return null
    const now = new Date().toISOString()
    const title = patch.title.trim()
    let slug = cur.slug
    if (title !== cur.title) {
      slug = uniqueSlug(slugifyTitle(title), cur.slug)
    }
    let cover_image = cur.cover_image ?? null
    if (patch.cover_image !== undefined) {
      cover_image =
        patch.cover_image != null && String(patch.cover_image).trim() !== ''
          ? patch.cover_image.trim()
          : null
    }
    const updated: BlogPost = {
      ...cur,
      title,
      excerpt: patch.excerpt.trim(),
      body: patch.body.trim(),
      cover_image,
      slug,
      updatedAt: now,
    }
    posts[idx] = updated
    writePosts(posts)
    return updated
  },

  deletePost(id: string, editorUserId: string): boolean {
    const posts = readPosts()
    const cur = posts.find((p) => p.id === id)
    if (!cur || cur.authorUserId !== editorUserId) return false
    writePosts(posts.filter((p) => p.id !== id))
    return true
  },

  canEdit(post: BlogPost, userId: string | null): boolean {
    if (!userId || post.authorRole === 'editorial') return false
    return post.authorUserId === userId
  },
}
