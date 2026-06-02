import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useLocale } from '../../contexts/LocaleContext'

export function HeroSection() {
  const { t } = useLocale()
  return (
    <section className="relative min-h-[min(100vh,720px)] overflow-hidden rounded-[var(--radius-md)] bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#6366F1] px-6 py-16 text-white md:px-12">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-48 w-48 rounded-full bg-[#F59E0B]/40 blur-2xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">{t('home.findInternship')}</h1>
          <p className="mt-4 text-lg text-blue-100">{t('home.signInToApply')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jobs"><Button size="lg">{t('home.findInternship')}</Button></Link>
            <Link to="/register"><Button variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">{t('nav.postJob')}</Button></Link>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="rounded-[var(--radius-md)] bg-white/95 p-6 text-[var(--color-heading)] shadow-xl">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">{t('home.vacancies')}</p>
            <div className="mt-4 space-y-3">
              {['skills', 'experience', 'portfolio'].map((key, i) => (
                <div key={key} className="overflow-hidden rounded-lg bg-[var(--color-bg-muted)]">
                  <div className="h-2 animate-pulse rounded bg-[var(--color-primary)]" style={{ width: `${40 + i * 25}%`, animationDelay: `${i * 200}ms` }} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-[var(--color-success)]">✓ Steppy</p>
          </div>
        </div>
      </div>
    </section>
  )
}
