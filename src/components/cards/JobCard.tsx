import { Link, useNavigate } from 'react-router-dom'
import type { Vacancy, VacancyWithScore } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { showGuestAuthRequiredToast } from '../../utils/guestAuthToast'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { MatchScore } from '../ui/MatchScore'
import { parseSkills } from '../../utils/helpers'

interface JobCardProps {
  job: Vacancy | VacancyWithScore | (Vacancy & { matchedFields?: string[]; highlightText?: string })
  /** Куда вести при клике (по умолчанию публичная карточка вакансии) */
  detailHref?: string
  showMatch?: boolean
  highlightText?: string
  matchedFields?: string[]
}

const HighlightedText: React.FC<{ text: string; highlight?: string }> = ({ text, highlight }) => {
  if (!highlight || !text) return <>{text}</>

  const lowerText = text.toLowerCase()
  const lowerHighlight = highlight.toLowerCase()
  const index = lowerText.indexOf(lowerHighlight)

  if (index === -1) return <>{text}</>

  return (
    <>
      {text.substring(0, index)}
      <mark className="bg-yellow-300 font-semibold">{text.substring(index, index + highlight.length)}</mark>
      {text.substring(index + highlight.length)}
    </>
  )
}

export function JobCard({ job, detailHref, showMatch, highlightText, matchedFields }: JobCardProps) {
  const { t } = useLocale()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const withScore = 'match_score' in job ? job : null
  const skills = parseSkills(job.required_skills).slice(0, 4)
  const jobMatchedFields = matchedFields || (job as { matchedFields?: string[] }).matchedFields || []
  const jobHighlightText = highlightText || (job as { highlightText?: string }).highlightText
  const href = detailHref ?? `/jobs/${job.id}`

  const cardInner = (
    <Card className="h-full transition hover:shadow-lg hover:border-indigo-300 transform hover:scale-[1.02] duration-300 bg-gradient-to-br from-white to-slate-50 border-slate-200 hover:from-indigo-50">
        <div className="flex h-full flex-col gap-4">
          {jobMatchedFields.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {jobMatchedFields.map((field: string) => (
                <span key={field} className="rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-800">
                  ✓ {field}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              {(job.listing_tier === 'premium' || job.is_featured) && (
                <Badge variant="warning" className="mb-2">
                  {t('billing.hotBadge')}
                </Badge>
              )}
              {job.listing_tier === 'standard' && (
                <Badge variant="info" className="mb-2 ml-1">
                  {t('billing.standardBadge')}
                </Badge>
              )}
              <h3 className="truncate text-lg font-bold text-slate-900">
                <HighlightedText text={job.title || t('common.noResults')} highlight={jobHighlightText} />
              </h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <span>📍</span>
                <HighlightedText text={job.location} highlight={jobHighlightText} />
              </p>
            </div>
            {showMatch && withScore && (
              <div className="shrink-0">
                <MatchScore score={withScore.match_score} />
              </div>
            )}
          </div>

          <div className="flex-1">
            <p className="line-clamp-3 text-sm leading-relaxed text-slate-700">
              <HighlightedText text={job.description || t('common.notSpecified')} highlight={jobHighlightText} />
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span>💻</span>
              {t('jobs.requiredSkills')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <Badge key={s} variant="info" className="px-2.5 py-1 text-xs">
                  <HighlightedText text={s} highlight={jobHighlightText} />
                </Badge>
              ))}
              {skills.length < parseSkills(job.required_skills).length && (
                <Badge variant="default" className="px-2.5 py-1 text-xs font-medium">
                  +{parseSkills(job.required_skills).length - skills.length}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="text-blue-500">🕐</span>
              <span className="font-medium">{t(`employment.${job.employment_type}`)}</span>
            </div>
            {job.min_experience_years > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <span className="text-amber-500">💼</span>
                <span>
                  от {job.min_experience_years} {t('candidates.years')}
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
  )

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        className="block min-w-0 h-full w-full cursor-pointer text-left"
        onClick={() => showGuestAuthRequiredToast(t, navigate)}
      >
        {cardInner}
      </button>
    )
  }

  return (
    <Link to={href} className="block min-w-0 h-full">
      {cardInner}
    </Link>
  )
}
