import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { matchingApi, vacanciesApi } from '../../api'
import type { Vacancy } from '../../types'
import type { CandidateResponse } from '../../types/matching'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { MatchScore } from '../../components/ui/MatchScore'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { parseSkills } from '../../utils/helpers'

export function FindCandidates() {
  const { id } = useParams<{ id: string }>()
  const [vacancy, setVacancy] = useState<Vacancy | null>(null)
  const [candidates, setCandidates] = useState<CandidateResponse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    Promise.all([
      vacanciesApi.getById(id),
      matchingApi.getCandidatesForVacancy(id),
    ])
      .then(([vacRes, candRes]) => {
        if (!cancelled) {
          setVacancy(vacRes.data)
          setCandidates(candRes.data)
        }
      })
      .catch(() => { if (!cancelled) setVacancy(null); setCandidates([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [id])

  if (loading) return <PageLoading />
  if (!vacancy) return <p className="text-slate-600">Вакансия не найдена</p>

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Кандидаты на вакансию</h1>
      <p className="mt-1 text-slate-600">{vacancy.title}</p>
      <div className="mt-6 space-y-4">
        {candidates.length === 0 ? (
          <EmptyState title="Кандидатов не найдено" description="Попробуйте изменить требования вакансии" />
        ) : (
          candidates.map(c => (
            <Card key={c.user_id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-800">{c.email}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {parseSkills(c.skills).slice(0, 5).map(s => (
                      <Badge key={s} variant="info">{s}</Badge>
                    ))}
                  </div>
                  {c.location && <p className="mt-1 text-sm text-slate-500">Город: {c.location}</p>}
                  {c.experience_years > 0 && (
                    <p className="text-sm text-slate-500">Опыт: {c.experience_years} лет</p>
                  )}
                  {c.education && <p className="text-sm text-slate-500">Образование: {c.education}</p>}
                  {c.availability && <Badge className="mt-1">{c.availability}</Badge>}
                </div>
                <MatchScore score={c.match_score} />
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
