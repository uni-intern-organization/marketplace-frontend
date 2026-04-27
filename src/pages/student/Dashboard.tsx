import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

export function StudentDashboard() {
  const { profile } = useAuth()
  const { t } = useLocale()
  const name = profile && 'full_name' in profile ? profile.full_name : null

  const sections = [
    { title: t('nav.careerAi'), description: t('careerAi.dashboardHint'), to: '/career-ai', cta: t('dashboard.goTo') },
    { title: t('dashboard.blogTips'), description: t('dashboard.blogTipsDesc'), to: '/blog/new', cta: t('blog.writePost') },
    { title: t('dashboard.findInternship'), description: t('dashboard.findInternshipDesc'), to: '/student/jobs', cta: t('dashboard.viewVacancies') },
    { title: t('dashboard.recommendations'), description: t('dashboard.recommendationsDesc'), to: '/student/recommendations', cta: t('dashboard.recommendationsBtn') },
    { title: t('dashboard.myApplications'), description: t('dashboard.myApplicationsDesc'), to: '/student/applications', cta: t('dashboard.goTo') },
    { title: t('dashboard.invitations'), description: t('dashboard.invitationsDesc'), to: '/student/invitations', cta: t('dashboard.goTo') },
    { title: t('dashboard.profile'), description: t('dashboard.profileDesc'), to: '/student/profile', cta: t('dashboard.edit') },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
          {name ? t('dashboard.studentGreeting') + name : t('dashboard.studentTitle')}
        </h1>
        <p className="mt-1 text-slate-600">
          {t('dashboard.studentSubtitle')}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ title, description, to, cta }) => (
          <Card key={to} className="flex flex-col">
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <p className="flex-1 text-sm text-slate-600">{description}</p>
            <Link to={to} className="mt-4 inline-block">
              <Button variant="outline" size="sm">{cta}</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
