import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi } from '../../api'
import type { Hackathon } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { Input } from '../../components/ui/Input'

const CRITERIA = ['innovation', 'technical', 'design', 'presentation'] as const

export function HackathonJudging() {
  const { id } = useParams<{ id: string }>()
  const { role } = useAuth()
  const { t } = useLocale()
  const [hackathon, setHackathon] = useState<Hackathon | null>(null)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [leaderboard, setLeaderboard] = useState<Array<{ place: number; prize_amount_kzt: number; internship_offer: boolean }>>([])
  const [loading, setLoading] = useState(true)
  const [publishing, setPublishing] = useState(false)

  useEffect(() => {
    if (!id) return
    Promise.all([hackathonsApi.get(id), hackathonsApi.leaderboard(id)])
      .then(([h, lb]) => {
        setHackathon(h.data)
        setLeaderboard(lb.data)
        const init: Record<string, number> = {}
        CRITERIA.forEach((c) => { init[c] = 0 })
        setScores(init)
      })
      .finally(() => setLoading(false))
  }, [id])

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0)

  const publishDemoResults = async () => {
    if (!id) return
    setPublishing(true)
    try {
      await hackathonsApi.publishResults(id, [
        { place: 1, prize_amount_kzt: hackathon?.prize_pool_kzt ? hackathon.prize_pool_kzt * 0.5 : 0, internship_offer: true },
        { place: 2, prize_amount_kzt: hackathon?.prize_pool_kzt ? hackathon.prize_pool_kzt * 0.3 : 0 },
        { place: 3, prize_amount_kzt: hackathon?.prize_pool_kzt ? hackathon.prize_pool_kzt * 0.2 : 0 },
      ])
      toast.success(t('hackathonJudging.published'))
      const { data } = await hackathonsApi.leaderboard(id)
      setLeaderboard(data)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setPublishing(false)
    }
  }

  if (loading) return <PageLoading />
  if (!hackathon) return <p>{t('common.noResults')}</p>

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/recruiter/hackathons" className="text-sm text-violet-600 hover:underline">{t('common.back')}</Link>
      <h1 className="text-2xl font-bold">{t('hackathonJudging.title')}</h1>
      <p className="text-slate-600">{hackathon.title}</p>

      {role === 'recruiter' && (
        <Card>
          <h2 className="font-semibold">{t('hackathonJudging.scoringGrid')}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CRITERIA.map((c) => (
              <Input
                key={c}
                type="number"
                min={0}
                max={10}
                label={t(`hackathonJudging.criteria.${c}`)}
                value={scores[c]}
                onChange={(e) => setScores((s) => ({ ...s, [c]: Number(e.target.value) || 0 }))}
              />
            ))}
          </div>
          <p className="mt-4 text-sm font-medium">{t('hackathonJudging.totalScore')}: {totalScore}</p>
        </Card>
      )}

      <Card>
        <h2 className="font-semibold">{t('hackathonJudging.leaderboard')}</h2>
        {leaderboard.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">{t('hackathonJudging.noResults')}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {leaderboard.map((row, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span>#{row.place}</span>
                <span>{row.prize_amount_kzt.toLocaleString()} ₸</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
      {role === 'recruiter' && (
        <Button onClick={publishDemoResults} loading={publishing}>{t('hackathonJudging.publish')}</Button>
      )}
    </div>
  )
}
