import { Link } from 'react-router-dom'
import type { Vacancy, VacancyWithScore } from '../../types'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { MatchScore } from '../ui/MatchScore'
import { parseSkills } from '../../utils/helpers'

interface JobCardProps {
  job: Vacancy | VacancyWithScore
  showMatch?: boolean
}

export function JobCard({ job, showMatch }: JobCardProps) {
  const withScore = 'match_score' in job ? job : null
  const skills = parseSkills(job.required_skills).slice(0, 3)

  return (
    <Link to={`/student/jobs/${job.id}`}>
      <Card className="transition hover:shadow-md">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-slate-800">{job.title || 'Без названия'}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">{job.description || '—'}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {skills.map(s => (
                <Badge key={s} variant="info">{s}</Badge>
              ))}
              {job.location && <Badge variant="default">{job.location}</Badge>}
              {job.employment_type && <Badge variant="default">{job.employment_type}</Badge>}
            </div>
          </div>
          {showMatch && withScore && (
            <MatchScore score={withScore.match_score} />
          )}
        </div>
      </Card>
    </Link>
  )
}
