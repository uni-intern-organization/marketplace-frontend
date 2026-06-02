import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { matchingApi, vacanciesApi } from '../../api'
import { ApiError } from '../../api/client'
import { showBillingUpsellToast } from '../../utils/billingToast'
import type { Vacancy } from '../../types'
import type { CandidateResponse } from '../../types/matching'
import type { SearchStudentResult } from '../../api/search'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MatchScore } from '../../components/ui/MatchScore'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { parseSkills, getAvailabilityLabel } from '../../utils/helpers'

function toSearchStudentResult(c: CandidateResponse): SearchStudentResult {
  return {
    id: c.user_id,
    email: c.email,
    skills: c.skills,
    education: c.education,
    experience_years: c.experience_years,
    location: c.location,
    availability: c.availability,
  }
}

export function FindCandidates() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useLocale()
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
      .catch((err) => {
        if (!cancelled) {
          setVacancy(null)
          setCandidates([])
        }
        if (err instanceof ApiError && err.code === 'subscription_required') {
          showBillingUpsellToast(t, navigate, err)
        }
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [id])

  const openProfile = (c: CandidateResponse) => {
    navigate(`/recruiter/candidates/${c.user_id}`, { state: { candidate: toSearchStudentResult(c) } })
  }

  if (loading) return <PageLoading />
  if (!vacancy) return <p className="text-slate-600">{t('common.noResults')}</p>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{t('candidates.title')}</h1>
        <p className="mt-2">
          <span className="text-lg font-semibold text-indigo-600">{vacancy.title}</span>
          <span className="ml-2 text-sm text-slate-600">Должность • Показаны критерии подбора</span>
        </p>
      </div>
      
      <div className="space-y-4">
        {candidates.length === 0 ? (
          <EmptyState title={t('candidates.noCandidates')} description={t('candidates.changeRequirements')} />
        ) : (
          <>
            <p className="text-sm text-slate-600">
              Найдено <span className="font-semibold text-slate-900">{candidates.length}</span> кандидатов
            </p>
            <div className="space-y-3">
              {candidates.map(c => (
                <Card
                  key={c.user_id}
                  className="cursor-pointer transition hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2"
                  role="button"
                  tabIndex={0}
                  onClick={() => openProfile(c)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProfile(c) } }}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{c.email}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {parseSkills(c.skills).slice(0, 5).map(s => (
                          <Badge key={s} variant="info">{s}</Badge>
                        ))}
                      </div>
                      <div className="mt-2 grid gap-1 text-sm text-slate-600 sm:grid-cols-2">
                        {c.location && <p>{t('candidates.city')}: <span className="font-medium text-slate-900">{c.location}</span></p>}
                        {c.experience_years > 0 && (
                          <p>{t('candidates.experience')}: <span className="font-medium text-slate-900">{c.experience_years} {t('candidates.years')}</span></p>
                        )}
                      </div>
                      {c.education && <p className="mt-1 text-sm text-slate-600">{t('common.education')}: <span className="font-medium text-slate-900">{c.education}</span></p>}
                      {c.availability && (
                        <Badge className="mt-2">
                          {getAvailabilityLabel(c.availability, t)}
                        </Badge>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                      <MatchScore score={c.match_score} />
                      <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); openProfile(c) }}>
                        {t('candidates.studentProfileBtn')}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

