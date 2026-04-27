import type { SearchStudentResult } from '../../api/search'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { parseSkills, getAvailabilityLabel } from '../../utils/helpers'

interface CandidateCardProps {
  candidate: SearchStudentResult
  onSelect?: (candidate: SearchStudentResult) => void
}

export function CandidateCard({ candidate, onSelect }: CandidateCardProps) {
  const { t } = useLocale()
  const skills = parseSkills(candidate.skills).slice(0, 5)

  return (
    <Card
      className={`h-full transition duration-300 transform bg-gradient-to-br from-white to-slate-50 border-slate-200 ${
        onSelect 
          ? 'cursor-pointer hover:shadow-lg hover:border-indigo-300 hover:scale-[1.02]' 
          : 'hover:shadow-md'
      }`}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect ? () => onSelect(candidate) : undefined}
      onKeyDown={onSelect ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(candidate) } } : undefined}
    >
      <div className="flex flex-col gap-4 h-full">
        {/* Header with profile */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 text-white font-semibold text-sm">
            {candidate.email.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900 truncate">{candidate.email}</p>
            {candidate.availability && (
              <Badge className="mt-1 text-xs" variant="success">
                {getAvailabilityLabel(candidate.availability, t)}
              </Badge>
            )}
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          {candidate.location && (
            <div className="flex items-center gap-1.5 text-slate-700">
              <span className="text-red-500 shrink-0">📍</span>
              <span className="truncate font-medium">{candidate.location}</span>
            </div>
          )}
          {candidate.experience_years > 0 && (
            <div className="flex items-center gap-1.5 text-slate-700">
              <span className="text-amber-500 shrink-0">💼</span>
              <span className="truncate font-medium">{candidate.experience_years} {t('candidates.years')}</span>
            </div>
          )}
          {candidate.education && (
            <div className="flex items-center gap-1.5 text-slate-700 col-span-2">
              <span className="text-blue-500 shrink-0">📚</span>
              <span className="truncate font-medium">{candidate.education}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        <div className="flex-1 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2.5">
            <span>💻</span>
            Навыки
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skills.map(s => (
              <Badge key={s} variant="info" className="text-xs px-2.5 py-1">
                {s}
              </Badge>
            ))}
            {skills.length < parseSkills(candidate.skills).length && (
              <Badge variant="default" className="text-xs px-2.5 py-1 font-medium">
                +{parseSkills(candidate.skills).length - skills.length}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
