import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { moderationApi } from '../../api'
import type { ModerationQueueItem, Vacancy } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function ModeratorQueue() {
  const { t } = useLocale()
  const [params] = useSearchParams()
  const isHackathons = params.get('type') === 'hackathons'
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [hackathons, setHackathons] = useState<ModerationQueueItem[]>([])
  const [loading, setLoading] = useState(true)
  const [reviewing, setReviewing] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    const req = isHackathons ? moderationApi.getHackathonQueue() : moderationApi.getVacancyQueue()
    req
      .then(({ data }) => {
        if (isHackathons) setHackathons(data.items as ModerationQueueItem[])
        else setVacancies(data.items as Vacancy[])
      })
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [isHackathons])

  const review = async (id: string, action: 'approve' | 'reject' | 'needs_revision') => {
    setReviewing(id)
    try {
      const comment = action !== 'approve' ? window.prompt(t('moderator.comment')) ?? '' : ''
      if (isHackathons) {
        await moderationApi.reviewHackathon(id, { action, comment })
      } else {
        await moderationApi.reviewVacancy(id, { action, comment })
      }
      toast.success(t('moderator.reviewed'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setReviewing(null)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="moderator">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">
          {isHackathons ? t('moderator.hackathonQueue') : t('moderator.vacancyQueue')}
        </h1>

        <ul className="space-y-4">
          {isHackathons ? (
            hackathons.length === 0 ? (
              <p className="text-slate-500">{t('moderator.queueEmpty')}</p>
            ) : (
              hackathons.map((h) => (
                <li key={h.id}>
                  <Card>
                    <p className="font-semibold">{h.id}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button size="sm" loading={reviewing === h.id} onClick={() => review(h.id, 'approve')}>
                        {t('moderator.approve')}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => review(h.id, 'needs_revision')}>
                        {t('moderator.revision')}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => review(h.id, 'reject')}>
                        {t('moderator.reject')}
                      </Button>
                    </div>
                  </Card>
                </li>
              ))
            )
          ) : vacancies.length === 0 ? (
            <p className="text-slate-500">{t('moderator.queueEmpty')}</p>
          ) : (
            vacancies.map((v) => (
              <li key={v.id}>
                <Card>
                  <h2 className="text-lg font-semibold">{v.title}</h2>
                  {v.location && <p className="text-sm text-slate-500">{v.location}</p>}
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{v.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" loading={reviewing === v.id} onClick={() => review(v.id, 'approve')}>
                      {t('moderator.approve')}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => review(v.id, 'needs_revision')}>
                      {t('moderator.revision')}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => review(v.id, 'reject')}>
                      {t('moderator.reject')}
                    </Button>
                  </div>
                </Card>
              </li>
            ))
          )}
        </ul>
      </div>
    </RoleLayout>
  )
}
