import { ChevronRight, MapPin, GraduationCap, Briefcase } from 'lucide-react'
import type { CandidateResponse } from '../../types/matching'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Avatar } from '../ui/Avatar'
import { MatchScore } from '../ui/MatchScore'
import { useLocale } from '../../contexts/LocaleContext'
import { displayNameFromEmail, getAvailabilityLabel } from '../../utils/helpers'
import { SkillTags } from '../ui/SkillTags'

interface CandidateCardProps {
  candidate: CandidateResponse
  matchMax: number
  matchLabel: string
  viewProfileLabel: string
  onOpen: () => void
}

export function CandidateCard({
  candidate: c,
  matchMax,
  matchLabel,
  viewProfileLabel,
  onOpen,
}: CandidateCardProps) {
  const { t } = useLocale()
  const displayName = displayNameFromEmail(c.email)

  return (
    <Card
      className="group cursor-pointer border-slate-200/80 transition hover:border-indigo-200 hover:shadow-md"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 gap-4">
          <Avatar name={displayName} size="lg" className="shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-semibold text-slate-900">{displayName}</h3>
              <span className="truncate text-xs text-slate-500">{c.email}</span>
            </div>
            {c.skills?.trim() && (
              <div className="mt-3">
                <SkillTags skills={c.skills} max={8} />
              </div>
            )}
            <dl className="mt-3 grid gap-1.5 text-sm text-slate-600 sm:grid-cols-2">
              {c.location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="truncate">{c.location}</span>
                </div>
              )}
              {c.experience_years > 0 && (
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>
                    {c.experience_years} {t('candidates.years')}
                  </span>
                </div>
              )}
              {c.education && (
                <div className="flex items-start gap-1.5 sm:col-span-2">
                  <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="line-clamp-2">{c.education}</span>
                </div>
              )}
            </dl>
            {c.availability && (
              <div className="mt-2">
                <Badge variant="default">{getAvailabilityLabel(c.availability, t)}</Badge>
              </div>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-col sm:border-0 sm:pt-0">
          <MatchScore score={c.match_score} max={matchMax} showLabel={!!matchLabel} />
          <Button
            variant="primary"
            size="sm"
            className="gap-1"
            onClick={(e) => {
              e.stopPropagation()
              onOpen()
            }}
          >
            {viewProfileLabel}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
