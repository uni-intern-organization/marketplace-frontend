import { Link } from 'react-router-dom'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'

export function NotFound() {
  const { t } = useLocale()
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-slate-800">404</h1>
      <p className="mt-2 text-slate-600">{t('shared.notFound')}</p>
      <p className="mt-1 text-sm text-slate-500">{t('shared.notFoundDesc')}</p>
      <Link to="/" className="mt-6">
        <Button>{t('shared.goHome')}</Button>
      </Link>
    </div>
  )
}
