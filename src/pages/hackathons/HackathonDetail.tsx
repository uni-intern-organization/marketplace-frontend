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

  useEffect(() => {
    if (!id) return
    hackathonsApi
      .get(id)
      .then(({ data }) => setH(data))
      .finally(() => setLoading(false))
  }, [id])

  const register = async () => {
    if (!id) return
    try {
      await hackathonsApi.register(id)
      toast.success(t('hackathons.registered'))
    } catch {
      toast.error(t('profile.saveError'))
    }
  }

  if (loading) return <PageLoading />
  if (!h) return <p>{t('common.noResults')}</p>

  return (
    <Card>
      <h1 className="text-2xl font-bold">{h.title}</h1>
      <GuestTeaser isGuest={!isAuthenticated} title={t('guest.needAuthTitle')}>
        <p className="mt-2">{h.description}</p>
        <p className="mt-4 text-violet-700 font-semibold">{h.prize_pool_kzt.toLocaleString()} ₸</p>
      </GuestTeaser>
      {isAuthenticated && role === 'student' && (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={register}>{t('hackathons.register')}</Button>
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
