import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { hackathonsApi } from '../../api'
import type { Hackathon, RankingRow } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'

export function HackathonResults() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [hackathon, setHackathon] = useState<Hackathon | null>(null)
  const [leaderboard, setLeaderboard] = useState<Array<{ place: number; prize_amount_kzt: number; internship_offer: boolean }>>([])
  const [ranking, setRanking] = useState<RankingRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    Promise.all([
      hackathonsApi.get(id),
      hackathonsApi.leaderboard(id),
      hackathonsApi.ranking(id).catch(() => ({ data: { ranking: [] } })),
    ])
      .then(([h, lb, r]) => {
        setHackathon(h.data)
        setLeaderboard(lb.data)
        setRanking(r.data.ranking)
      })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <PageLoading />
  if (!hackathon) return <p>{t('common.noResults')}</p>

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to={`/hackathons/${id}`} className="text-sm text-violet-600 hover:underline">{t('common.back')}</Link>
      <h1 className="text-2xl font-bold">{t('hackathons.results')}</h1>
      <p className="text-slate-600">{hackathon.title}</p>

      <Card>
        <h2 className="font-semibold">{t('hackathonJudging.leaderboard')}</h2>
        <ul className="mt-4 space-y-2">
          {leaderboard.map((row) => (
            <li key={row.place} className="flex justify-between text-sm border-b pb-2">
              <span>#{row.place}</span>
              <span>{row.prize_amount_kzt.toLocaleString()} ₸ {row.internship_offer && '· internship'}</span>
            </li>
          ))}
        </ul>
      </Card>

      {ranking.length > 0 && (
        <Card>
          <h2 className="font-semibold">{t('hackathonJudging.liveRanking')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {ranking.map((row) => (
              <li key={row.submission_id} className="flex justify-between">
                <span>#{row.rank}</span>
                <span>{row.total_score.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}
