import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { BlogPost } from '../../types/community'
import { communityStore, COMMUNITY_UPDATED_EVENT } from '../../services/communityStore'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export function BlogListPage() {
  const { t } = useLocale()
  const { isAuthenticated, role } = useAuth()
  const canWrite = isAuthenticated && (role === 'student' || role === 'recruiter')
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    const load = () => setPosts(communityStore.listPosts())
    load()
    window.addEventListener(COMMUNITY_UPDATED_EVENT, load)
    return () => window.removeEventListener(COMMUNITY_UPDATED_EVENT, load)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q)
    )
  }, [posts, query])

  return (
    <div className="editorial-blog-list mx-auto max-w-5xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="catalog-kicker">Люди · Карьера · Навыки</p><h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">{t('blog.title')}</h1>
          <p className="mt-2 text-slate-600">{t('blog.subtitle')}</p>
        </div>
        {canWrite && (
          <Link to="/blog/new">
            <Button>{t('blog.writePost')}</Button>
          </Link>
        )}
      </div>

      <div>
        <label className="sr-only" htmlFor="blog-search">
          {t('blog.search')}
        </label>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('blog.searchPlaceholder')}
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <ul className="editorial-blog-grid space-y-4">
        {filtered.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`} className="block">
              <Card padding="none" className="overflow-hidden transition hover:border-indigo-200 hover:shadow-md">
                <div className="flex flex-col sm:flex-row">
                  {post.cover_image ? (
                    <div className="flex h-44 w-full shrink-0 items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 p-4 ring-1 ring-inset ring-slate-200/80 sm:h-52 sm:w-48 md:w-56">
                      <img
                        src={post.cover_image}
                        alt=""
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                      {post.authorRole === 'editorial' ? t('blog.editorial') : t(`roles.${post.authorRole}`)} ·{' '}
                      {post.authorName}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-slate-900">{post.title}</h2>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">{post.excerpt}</p>
                    <span className="mt-3 inline-block text-sm font-medium text-indigo-600">{t('blog.readMore')} →</span>
                  </div>
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="text-center text-slate-500">{t('blog.noPosts')}</p>
      )}

      {!isAuthenticated && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          {t('blog.loginToWrite')}{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:underline">
            {t('nav.login')}
          </Link>
        </p>
      )}
    </div>
  )
}
