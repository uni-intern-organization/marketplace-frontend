import { Link } from 'react-router-dom'
import { Briefcase, Laptop, Trophy } from 'lucide-react'
import { useLocale } from '../../contexts/LocaleContext'

const cards = [
  { to: '/jobs', icon: Briefcase, title: 'nav.vacancies', desc: 'home.howStudent2' },
  { to: '/freelance', icon: Laptop, title: 'nav.freelance', desc: 'home.statFreelance' },
  { to: '/hackathons', icon: Trophy, title: 'nav.hackathons', desc: 'home.statHackathons' },
]

export function ProductCards() {
  const { t } = useLocale()
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map(({ to, icon: Icon, title, desc }) => (
        <Link
          key={to}
          to={to}
          className="group rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <Icon className="h-10 w-10 text-[var(--color-primary)]" />
          <h3 className="mt-4 text-lg font-semibold text-[var(--color-heading)]">{t(title)}</h3>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">{t(desc)}</p>
          <span className="mt-4 inline-block text-sm font-medium text-[var(--color-primary)]">{t('dashboard.goTo')} →</span>
        </Link>
      ))}
    </div>
  )
}
