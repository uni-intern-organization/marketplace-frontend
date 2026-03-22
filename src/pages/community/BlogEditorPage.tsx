import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { communityStore } from '../../services/communityStore'
import { getCommunityAuthorName } from '../../utils/communityDisplay'
import { compressImageToDataUrl } from '../../utils/blogImage'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function BlogEditorPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { t } = useLocale()
  const { userId, email, profile, role } = useAuth()
  const isEdit = Boolean(slug)
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [body, setBody] = useState('')
  const [coverImage, setCoverImage] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!slug || !userId) return
    const post = communityStore.getPostBySlug(slug)
    if (!post) {
      toast.error(t('blog.notFound'))
      navigate('/blog')
      return
    }
    if (!communityStore.canEdit(post, userId)) {
      toast.error(t('blog.cannotEdit'))
      navigate(`/blog/${slug}`)
      return
    }
    setTitle(post.title)
    setExcerpt(post.excerpt)
    setBody(post.body)
    setCoverImage(post.cover_image ?? null)
  }, [slug, userId, navigate, t])

  const handlePickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const dataUrl = await compressImageToDataUrl(file)
      setCoverImage(dataUrl)
    } catch (err) {
      const code = err instanceof Error ? err.message : ''
      if (code === 'INVALID_TYPE') toast.error(t('blog.coverImageInvalid'))
      else if (code === 'TOO_LARGE') toast.error(t('blog.coverImageTooLarge'))
      else toast.error(t('blog.coverImageTooLarge'))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId || !role || (role !== 'student' && role !== 'recruiter')) {
      toast.error(t('shared.unauthorized'))
      return
    }
    if (!title.trim() || !excerpt.trim() || !body.trim()) {
      toast.error(t('blog.fillAll'))
      return
    }
    setSaving(true)
    try {
      if (isEdit && slug) {
        const current = communityStore.getPostBySlug(slug)
        if (!current) {
          toast.error(t('blog.notFound'))
          return
        }
        const updated = communityStore.updatePost(current.id, userId, {
          title,
          excerpt,
          body,
          cover_image: coverImage,
        })
        if (!updated) {
          toast.error(t('blog.saveError'))
          return
        }
        toast.success(t('blog.saved'))
        navigate(`/blog/${updated.slug}`)
      } else {
        const name = getCommunityAuthorName(profile, role, email)
        const post = communityStore.createPost({
          title,
          excerpt,
          body,
          cover_image: coverImage,
          authorUserId: userId,
          authorName: name,
          authorRole: role,
        })
        toast.success(t('blog.published'))
        navigate(`/blog/${post.slug}`)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/blog" className="text-sm font-medium text-indigo-600 hover:underline">
        ← {t('blog.backToList')}
      </Link>
      <h1 className="text-2xl font-bold text-slate-800">
        {isEdit ? t('blog.editPost') : t('blog.newPost')}
      </h1>
      <p className="text-sm text-slate-600">{t('blog.editorHint')}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label={t('blog.fieldTitle')} value={title} onChange={(e) => setTitle(e.target.value)} required />
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">{t('blog.fieldExcerpt')}</label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={3}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <label className="block text-sm font-medium text-slate-700">{t('blog.coverImageLabel')}</label>
          <p className="mt-1 text-xs text-slate-500">{t('blog.coverImageHint')}</p>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handlePickImage}
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              {t('blog.coverImageChoose')}
            </Button>
            {coverImage && (
              <Button type="button" variant="ghost" size="sm" onClick={() => setCoverImage(null)}>
                {t('blog.coverImageRemove')}
              </Button>
            )}
          </div>
          {coverImage && (
            <div className="mt-4 flex max-h-64 min-h-[140px] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-4">
              <img
                src={coverImage}
                alt=""
                className="max-h-56 max-w-full object-contain"
                decoding="async"
              />
            </div>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">{t('blog.fieldBody')}</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={14}
            required
            placeholder={t('blog.bodyPlaceholder')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={saving}>
            {isEdit ? t('blog.save') : t('blog.publish')}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/blog')}>
            {t('common.cancel')}
          </Button>
        </div>
      </form>
    </div>
  )
}
