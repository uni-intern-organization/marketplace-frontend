import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi } from '../../api'
import type { Hackathon } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'
import { GuestTeaser } from '../../components/GuestTeaser'
import { Card } from '../../components/ui/Card'

export function HackathonDetail() {
  const { id } = useParams<{ id: string }>()
  const { role, isAuthenticated } = useAuth()
  const { t } = useLocale()
  const [h, setH] = useState<Hackathon | null>(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)

  useEffect(() => {
    if (!id) return
    hackathonsApi
      .get(id)
      .then(({ data }) => setH(data))
      .finally(() => setLoading(false))
  }, [id])

  const register = async () => {
    if (!id || h?.registered) return
    setRegistering(true)
    try {
      const { data } = await hackathonsApi.register(id)
      setH((prev) => (prev ? { ...prev, registered: true } : prev))
      toast.success(
        data.status === 'already_registered' ? t('hackathons.registered') : t('hackathons.registered'),
      )
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('profile.saveError'))
    } finally {
      setRegistering(false)
    }
  }

  if (loading) return <PageLoading />
  if (!h) return <p>{t('common.noResults')}</p>

  const isRegistered = Boolean(h.registered)

  return (
    <Card className="editorial-detail-card">
      <h1 className="text-2xl font-bold">{h.title}</h1>
      <GuestTeaser isGuest={!isAuthenticated} title={t('guest.needAuthTitle')}>
        <p className="mt-2">{h.description}</p>
        <p className="mt-4 text-violet-700 font-semibold">{h.prize_pool_kzt.toLocaleString()} ₸</p>
      </GuestTeaser>
      {isAuthenticated && role === 'student' && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {isRegistered ? (
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              {t('hackathons.registered')}
            </span>
          ) : (
            <Button loading={registering} onClick={register}>
              {t('hackathons.register')}
            </Button>
          )}
          <Link to={`/hackathons/${id}/team`}>
            <Button variant="outline">{t('hackathonTeam.title')}</Button>
          </Link>
          <Link to={`/hackathons/${id}/workspace`}>
            <Button variant="outline">{t('hackathonWorkspace.title')}</Button>
          </Link>
        </div>
      )}
    </Card>
  )
}
