import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

export function RecruiterDashboard() {
  const { profile } = useAuth()
  const { t } = useLocale()
  const name = profile && 'company_name' in profile ? profile.company_name : null

  const sections = [
    { title: t('dashboard.blogTips'), description: t('dashboard.blogTipsDesc'), to: '/blog/new', cta: t('blog.writePost') },
    { title: t('dashboard.findCandidates'), description: t('dashboard.findCandidatesDesc'), to: '/', cta: t('dashboard.searchCandidates'), primary: true },
    { title: t('dashboard.myJobs'), description: t('dashboard.myJobsDesc'), to: '/recruiter/jobs', cta: t('dashboard.goTo') },
    { title: t('applications.title'), description: '', to: '/recruiter/applications', cta: t('dashboard.goTo') },
    { title: t('invitations.title'), description: t('dashboard.invitationsDesc'), to: '/recruiter/invitations', cta: t('dashboard.goTo') },
    { title: t('dashboard.companyProfile'), description: t('dashboard.companyProfileDesc'), to: '/recruiter/profile', cta: t('dashboard.edit') },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
          {name || t('dashboard.recruiterTitle')}
        </h1>
        <p className="mt-1 text-slate-600">
          {t('dashboard.recruiterSubtitle')}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ title, description, to, cta, primary }) => (
          <Card key={to} className="flex flex-col">
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <p className="flex-1 text-sm text-slate-600">{description}</p>
            <Link to={to} className="mt-4 inline-block">
              <Button variant={primary ? 'primary' : 'outline'} size="sm">{cta}</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
