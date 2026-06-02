import { useLocale } from '../contexts/LocaleContext'
import { Card } from '../components/ui/Card'
import { Link } from 'react-router-dom'

export function ReviewsPage() {
  const { t } = useLocale()

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800">{t('reviews.title')}</h1>
      <p className="text-slate-600">{t('reviews.subtitle')}</p>
      <Card className="p-6">
        <p className="text-sm text-slate-600">{t('reviews.empty')}</p>
        <Link to="/jobs" className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline">
          {t('reviews.browseJobs')}
        </Link>
      </Card>
    </div>
  )
}
