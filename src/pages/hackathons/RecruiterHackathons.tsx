import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi } from '../../api'
import type { Hackathon } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'

function statusLabel(status: string, t: (key: string) => string): string {
  switch (status) {
    case 'draft':
      return t('hackathons.statusDraft')
    case 'pending_review':
      return t('hackathons.statusPendingReview')
    case 'registration_open':
      return t('hackathons.statusRegistrationOpen')
    case 'rejected':
      return t('hackathons.statusRejected')
    default:
      return status
  }
}

function isPubliclyVisible(status: string): boolean {
  return ['published', 'active', 'registration_open', 'registration_closed', 'in_progress', 'evaluation'].includes(status)
}

export function RecruiterHackathons() {
  const { t } = useLocale()
  const [list, setList] = useState<Hackathon[]>([])
  const [loading, setLoading] = useState(true)
  const [publishing, setPublishing] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    hackathonsApi
      .listMine()
      .then(({ data }) => setList(data ?? []))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const publish = async (id: string) => {
    setPublishing(id)
    try {
      await hackathonsApi.publish(id)
      toast.success(t('hackathons.submittedForModeration'))
      load()
    } catch {
      toast.error(t('profile.saveError'))
    } finally {
      setPublishing(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('hackathons.myEvents')}</h1>
        <Link to="/recruiter/hackathons/new"><Button>{t('hackathons.create')}</Button></Link>
      </div>
      {list.length === 0 ? (
        <p className="mt-6 text-slate-500">{t('hackathons.noEvents')}</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {list.map((h) => (
            <li key={h.id} className="rounded border p-4">
              <p className="font-semibold">{h.title}</p>
              <p className="text-sm text-slate-500">
                {statusLabel(h.status, t)} · {h.registration_count ?? 0} {t('hackathons.participants')}
              </p>
              {!isPubliclyVisible(h.status) && (
                <p className="mt-2 text-sm text-amber-700">{t('hackathons.visibleAfterModeration')}</p>
              )}
              {h.status === 'draft' && (
                <Button size="sm" className="mt-3" loading={publishing === h.id} onClick={() => publish(h.id)}>
                  {t('hackathons.publish')}
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
