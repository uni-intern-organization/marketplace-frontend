import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { BlogPost } from '../../types/community'
import { communityStore, COMMUNITY_UPDATED_EVENT } from '../../services/communityStore'
import { Button } from '../../components/ui/Button'

function renderBody(body: string) {
  return body.split(/\n{2,}/).map((para, i) => {
    const lines = para.split('\n')
    return (
      <p key={i} className="mb-4 leading-relaxed text-slate-700">
        {lines.map((line, li) => (
          <span key={li}>
            {formatInline(line)}
            {li < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    )
  })
}

/** Простое **bold** без зависимостей */
function formatInline(line: string) {
  const parts = line.split(/\*\*/)
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-slate-900">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  )
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { t } = useLocale()
  const { userId } = useAuth()
  const [post, setPost] = useState<BlogPost | undefined>(() =>
    slug ? communityStore.getPostBySlug(slug) : undefined
  )

  useEffect(() => {
    const sync = () => {
      if (slug) setPost(communityStore.getPostBySlug(slug))
    }
    sync()
    window.addEventListener(COMMUNITY_UPDATED_EVENT, sync)
    return () => window.removeEventListener(COMMUNITY_UPDATED_EVENT, sync)
  }, [slug])

  const canEdit = useMemo(() => (post ? communityStore.canEdit(post, userId) : false), [post, userId])

  useEffect(() => {
    if (!post?.title) return
    const prev = document.title
    document.title = `${post.title} · JumpY`
    return () => {
      document.title = prev
    }
  }, [post?.title])

  const handleDelete = () => {
    if (!post || !userId) return
    if (!window.confirm(t('blog.deleteConfirm'))) return
    if (communityStore.deletePost(post.id, userId)) {
      toast.success(t('blog.deleted'))
      navigate('/blog')
    } else {
      toast.error(t('blog.deleteError'))
    }
  }

  if (!slug || !post) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-slate-600">{t('blog.notFound')}</p>
        <Link to="/blog" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← {t('blog.backToList')}
        </Link>
      </div>
    )
  }

  const roleLabel =
    post.authorRole === 'editorial' ? t('blog.editorial') : t(`roles.${post.authorRole}`)

  return (
    <article className="editorial-article mx-auto max-w-3xl">
      <Link to="/blog" className="text-sm font-medium text-indigo-600 hover:underline">
        ← {t('blog.backToList')}
      </Link>

      <header className="mt-6 border-b border-slate-200 pb-6">
        <p className="text-sm text-slate-500">
          {roleLabel} · {post.authorName} · {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{post.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>
        {canEdit && (
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to={`/blog/${post.slug}/edit`}>
              <Button variant="outline" size="sm">
                {t('common.edit')}
              </Button>
            </Link>
            <Button variant="outline" size="sm" className="text-red-700 border-red-200 hover:bg-red-50" onClick={handleDelete}>
              {t('common.delete')}
            </Button>
          </div>
        )}
      </header>

      {post.cover_image ? (
        <figure className="mt-8 flex min-h-[min(220px,40vh)] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-8 shadow-md ring-1 ring-slate-900/5 sm:min-h-[260px] sm:px-8 sm:py-10">
          <img
            src={post.cover_image}
            alt={post.title}
            className="max-h-[min(480px,72vh)] w-auto max-w-full object-contain"
            decoding="async"
          />
        </figure>
      ) : null}

      <div className="prose prose-slate mt-8 max-w-none space-y-4">{renderBody(post.body)}</div>

      <footer className="mt-12 border-t border-slate-200 pt-8">
        <Link to="/blog" className="text-sm font-medium text-indigo-600 hover:underline">
          ← {t('blog.backToList')}
        </Link>
      </footer>
    </article>
  )
}
