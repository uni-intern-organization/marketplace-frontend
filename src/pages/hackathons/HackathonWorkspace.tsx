import { useEffect, useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi, type HackathonAnnouncement } from '../../api'
import { filesApi } from '../../api'
import type { Hackathon } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

function useCountdown(target?: string) {
  const [remaining, setRemaining] = useState('')
  useEffect(() => {
    if (!target) return
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now()
      if (diff <= 0) {
        setRemaining('0')
        return
      }
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      setRemaining(`${d}d ${h}h ${m}m`)
    }
    tick()
    const id = window.setInterval(tick, 60000)
    return () => window.clearInterval(id)
  }, [target])
  return remaining
}

export function HackathonWorkspace() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [hackathon, setHackathon] = useState<Hackathon | null>(null)
  const [announcements, setAnnouncements] = useState<HackathonAnnouncement[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [uploadedKey, setUploadedKey] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const countdown = useCountdown(hackathon?.ends_at)

  useEffect(() => {
    if (!id) return
    Promise.all([
      hackathonsApi.get(id),
      hackathonsApi.listAnnouncements(id).catch(() => ({ data: { announcements: [] } })),
    ])
      .then(([h, a]) => {
        setHackathon(h.data)
        setAnnouncements(a.data.announcements)
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const { data } = await filesApi.uploadResume(file)
      setUploadedKey(data.object_key)
      toast.success(t('hackathonWorkspace.fileUploaded'))
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    }
    e.target.value = ''
  }

  const submit = async () => {
    if (!id || !uploadedKey) return
    setSubmitting(true)
    try {
      await hackathonsApi.submit(id, uploadedKey)
      toast.success(t('hackathonWorkspace.submitted'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />
  if (!hackathon) return <p>{t('common.noResults')}</p>

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to={`/hackathons/${id}`} className="text-sm text-violet-600 hover:underline">{t('common.back')}</Link>
      <h1 className="text-2xl font-bold">{hackathon.title}</h1>
      {countdown && (
        <div className="rounded-lg bg-violet-50 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase text-violet-600">{t('hackathonWorkspace.countdown')}</p>
          <p className="text-2xl font-bold text-violet-800">{countdown}</p>
        </div>
      )}
      <Card className="space-y-4">
        <p className="text-sm"><strong>{t('hackathons.theme')}:</strong> {hackathon.theme}</p>
        <input ref={fileRef} type="file" className="hidden" onChange={handleUpload} />
        <Button variant="outline" onClick={() => fileRef.current?.click()}>{t('hackathonWorkspace.uploadFile')}</Button>
        {uploadedKey && <p className="text-xs text-slate-500">{uploadedKey}</p>}
        <Button onClick={submit} loading={submitting} disabled={!uploadedKey}>{t('hackathonWorkspace.submit')}</Button>
      </Card>
      <Card>
        <h2 className="font-semibold">{t('hackathonWorkspace.announcements')}</h2>
        {announcements.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">{t('hackathonWorkspace.noAnnouncements')}</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {announcements.map((a) => (
              <li key={a.id} className="border-b pb-2 text-sm">
                <p className="font-medium">{a.title}</p>
                <p className="text-slate-600">{a.body}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
