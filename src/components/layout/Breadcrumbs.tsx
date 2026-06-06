import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { useLocale } from '../../contexts/LocaleContext'

const LABELS: Record<string, string> = {
  student: 'sidebar.dashboard',
  jobs: 'nav.vacancies',
  freelance: 'nav.freelance',
  hackathons: 'nav.hackathons',
  applications: 'sidebar.applications',
  profile: 'sidebar.profile',
  recruiter: 'sidebar.dashboard',
  billing: 'sidebar.billing',
  messages: 'sidebar.messages',
  wallet: 'sidebar.wallet',
  onboarding: 'onboarding.title',
  settings: 'sidebar.notifications',
  notifications: 'sidebar.notifications',
}

export function Breadcrumbs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { t } = useLocale()
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length <= 1) return null

  const crumbs = parts.map((part, i) => {
    const path = '/' + parts.slice(0, i + 1).join('/')
    const labelKey = LABELS[part]
    const label = labelKey ? t(labelKey) : part
    return { path, label, isLast: i === parts.length - 1 }
  })

  const last = crumbs[crumbs.length - 1]

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm">
      <div className="hidden flex-wrap items-center gap-1 md:flex">
        {crumbs.map((c) =>
          c.isLast ? (
            <span key={c.path} className="text-[var(--color-text-muted)]">
              {c.label}
            </span>
          ) : (
            <span key={c.path} className="flex items-center gap-1">
              <Link to={c.path} className="text-[var(--color-primary)] hover:underline">
                {c.label}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
            </span>
          ),
        )}
      </div>
      <button
        type="button"
        className="flex items-center gap-1 text-[var(--color-primary)] md:hidden"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{last?.label}</span>
      </button>
    </nav>
  )
}
