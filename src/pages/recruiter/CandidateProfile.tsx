import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { invitationsApi, profileApi, searchApi, filesApi } from '../../api'
import { ApiError } from '../../api/client'
import { showBillingUpsellToast } from '../../utils/billingToast'
import type { SearchStudentResult } from '../../api/search'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { parseSkills, getAvailabilityLabel } from '../../utils/helpers'
import { openInNewTabAfter, PopupBlockedError } from '../../utils/openInNewTabAfter'
import { PortfolioSection } from '../../components/PortfolioSection'

/** Минимальные данные кандидата при переходе из заявок (без полного профиля). */
type MinimalCandidate = { id: string; email: string; skills?: string; education?: string; experience_years?: number; location?: string; availability?: string }

export function CandidateProfile() {
  const { studentId } = useParams<{ studentId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useLocale()
  const candidateFromState = location.state?.candidate as SearchStudentResult | undefined
  const [candidate, setCandidate] = useState<SearchStudentResult | MinimalCandidate | null>(null)
  const [loading, setLoading] = useState(true)
  const [isPartialProfile, setIsPartialProfile] = useState(false)
  const [invitationSent, setInvitationSent] = useState(false)
  const [loadingResume, setLoadingResume] = useState(false)
  const invitationAttempted = useRef(false)

  useEffect(() => {
    if (!studentId) {
      setLoading(false)
      return
    }
    if (candidateFromState) {
      setCandidate(candidateFromState)
      setLoading(false)
      return
    }
    const done = () => setLoading(false)
    searchApi
      .getStudentById(studentId)
      .then(({ data }) => {
        setCandidate(data)
        setIsPartialProfile(false)
        done()
      })
      .catch((err) => {
        if (err instanceof ApiError && err.code === 'subscription_required') {
          showBillingUpsellToast(t, navigate, err)
          done()
          return
        }
        profileApi
          .getUser(studentId)
          .then(({ data }) => {
            setCandidate({
              id: data.id,
              email: data.email,
              skills: '',
              education: '',
              experience_years: 0,
              location: '',
              availability: '',
            })
            setIsPartialProfile(true)
          })
          .catch(() => setCandidate(null))
          .finally(done)
      })
  }, [studentId, candidateFromState])

  const skipInvitation = location.state?.skipInvitation === true

  const handleViewResume = async () => {
    if (!studentId) return
    setLoadingResume(true)
    try {
      await openInNewTabAfter(() => filesApi.getStudentResumeUrl(studentId))
    } catch (err) {
      if (err instanceof PopupBlockedError) {
        toast.error(t('common.popupBlocked'))
      } else {
        toast.error(err instanceof Error ? err.message : 'Ошибка при открытии резюме')
      }
    } finally {
      setLoadingResume(false)
    }
  }

  useEffect(() => {
    if (!studentId || invitationAttempted.current) return
    invitationAttempted.current = true
    if (skipInvitation) return
    invitationsApi
      .create({ student_id: studentId })
      .then(() => {
        setInvitationSent(true)
        toast.success(t('candidates.invitationSent'))
      })
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.code === 'subscription_required') {
          showBillingUpsellToast(t, navigate, err)
          return
        }
        const message = err instanceof Error ? err.message : String(err)
        if (message.includes('invitation already sent') || message.includes('already sent')) {
          setInvitationSent(true)
          return
        }
        toast.error(t('candidates.invitationError'))
      })
  }, [studentId, t, skipInvitation, navigate])

  if (!studentId) {
    return (
      <div className="text-slate-600">
        {t('common.noResults')}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="text-slate-600">
        {t('common.loading')}
      </div>
    )
  }

  if (!candidate) {
    return (
      <div className="space-y-4">
        <p className="text-slate-600">{t('candidates.profileNotFound')}</p>
        <Button variant="outline" onClick={() => navigate(-1)}>
          {t('common.back')}
        </Button>
      </div>
    )
  }

  const skills = parseSkills(candidate.skills ?? '')

  return (
    <div className="max-w-2xl space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
          {t('candidates.profileTitle')}
        </h1>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleViewResume}
            loading={loadingResume}
          >
            {t('profile.download')}
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate(-1)} className="w-fit">
            {t('common.back')}
          </Button>
        </div>
      </div>

      {invitationSent && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          {t('candidates.invitationSent')}
        </div>
      )}

      {isPartialProfile && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {t('candidates.profilePartialOnly')}
        </p>
      )}

      <Card>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-slate-500">{t('auth.email')}</p>
            <p className="font-medium text-slate-800">{candidate.email}</p>
          </div>
          {candidate.location && (
            <div>
              <p className="text-sm text-slate-500">{t('candidates.city')}</p>
              <p className="text-slate-700">{candidate.location}</p>
            </div>
          )}
          {(candidate.experience_years ?? 0) > 0 && (
            <div>
              <p className="text-sm text-slate-500">{t('candidates.experience')}</p>
              <p className="text-slate-700">{candidate.experience_years} {t('candidates.years')}</p>
            </div>
          )}
          {candidate.education && (
            <div>
              <p className="text-sm text-slate-500">{t('common.education')}</p>
              <p className="text-slate-700">{candidate.education}</p>
            </div>
          )}
          {skills.length > 0 && (
            <div>
              <p className="mb-2 text-sm text-slate-500">{t('common.skills')}</p>
              <div className="flex flex-wrap gap-1">
                {skills.map(s => (
                  <Badge key={s} variant="info">{s}</Badge>
                ))}
              </div>
            </div>
          )}
          {candidate.availability && (
            <div>
              <p className="text-sm text-slate-500">{t('profile.availability')}</p>
              <Badge variant="default">{getAvailabilityLabel(candidate.availability, t)}</Badge>
            </div>
          )}
        </div>
      </Card>
      {studentId && <PortfolioSection studentId={studentId} />}
    </div>
  )
}
