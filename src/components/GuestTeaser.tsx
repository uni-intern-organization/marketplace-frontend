import { Link } from 'react-router-dom'
import { useLocale } from '../contexts/LocaleContext'
import { Button } from './ui/Button'

interface GuestTeaserProps {
  children: React.ReactNode
  isGuest: boolean
  title?: string
}

export function GuestTeaser({ children, isGuest, title }: GuestTeaserProps) {
  const { t } = useLocale()

  if (!isGuest) return <>{children}</>

  return (
    <div className="relative">
      <div className="max-h-48 overflow-hidden blur-[2px] select-none pointer-events-none" aria-hidden>
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-white/80 p-6 text-center backdrop-blur-sm">
        {title && <h2 className="text-lg font-semibold text-slate-900">{title}</h2>}
        <p className="mt-2 max-w-md text-sm text-slate-600">{t('guest.needAuthHint')}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link to="/login">
            <Button>{t('guest.openLogin')}</Button>
          </Link>
          <Link to="/register">
            <Button variant="outline">{t('guest.openRegister')}</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
