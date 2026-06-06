import type { Vacancy } from '../../types'
import { Link } from 'react-router-dom'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { parseSkills } from '../../utils/helpers'
import { formatDate } from '../../utils/helpers'

interface VacancyCardProps {
  job: Vacancy
  variant?: 'grid' | 'list'
  showApply?: boolean
  onApply?: () => void
}

export function VacancyCard({ job, variant = 'grid', showApply, onApply }: VacancyCardProps) {
  const isPremium = job.listing_tier === 'premium'
  const skills = parseSkills(job.required_skills).slice(0, 3)

  if (variant === 'list') {
    return (
      <div className="editorial-list-card group flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 py-3 hover:shadow-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-light)] text-sm font-bold text-[var(--color-primary)]">
          {job.company_name?.[0] ?? '?'}
        </div>
        <div className="min-w-0 flex-1">
          <Link to={`/jobs/${job.id}`} className="font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)]">{job.title}</Link>
          <p className="text-sm text-[var(--color-text-muted)]">{job.company_name} · {job.location}</p>
        </div>
        <div className="hidden gap-1 md:flex">{skills.map((s) => <Badge key={s}>{s}</Badge>)}</div>
        <div className="text-right">
          <p className="font-bold text-[var(--color-heading)]">{job.min_experience_years ? `${job.min_experience_years}+ лет` : '—'}</p>
          <p className="text-xs text-[var(--color-text-muted)]">{formatDate(job.created_at)}</p>
        </div>
        {showApply && (
          <Button size="sm" className="opacity-0 group-hover:opacity-100" onClick={onApply}>Откликнуться</Button>
        )}
      </div>
    )
  }

  return (
    <Link
      to={`/jobs/${job.id}`}
      className={`editorial-vacancy-card flex h-[220px] flex-col rounded-[var(--radius-md)] border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${isPremium ? 'border-[var(--color-accent)]' : 'border-[var(--color-border)]'}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-primary-light)] font-bold text-[var(--color-primary)]">
          {job.company_name?.[0] ?? '?'}
        </div>
        <div className="flex flex-col items-end gap-1">
          {job.company_verified && <Badge variant="success">Верифицирован</Badge>}
          {isPremium && <Badge variant="warning">Premium</Badge>}
        </div>
      </div>
      <h3 className="mt-3 line-clamp-2 font-semibold text-[var(--color-heading)]">{job.title}</h3>
      <p className="text-sm text-[var(--color-text-muted)]">{job.company_name}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {job.location && <Badge>{job.location}</Badge>}
        {job.employment_type && <Badge>{job.employment_type}</Badge>}
      </div>
      <div className="mt-auto flex items-end justify-between pt-2 text-sm">
        <span className="font-semibold">{job.employment_type}</span>
        <span className="text-[var(--color-text-muted)]">{formatDate(job.created_at)}</span>
      </div>
    </Link>
  )
}
