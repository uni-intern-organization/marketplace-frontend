import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { filesApi } from '../../api'
import type { RecruiterProfileResponse } from '../../types'
import { Button } from '../ui/Button'

export function Navbar() {
  const { isAuthenticated, role, email, profile, logout } = useAuth()
  const { locale, setLocale, t, locales, localeLabels } = useLocale()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [recruiterLogoUrl, setRecruiterLogoUrl] = useState<string | null>(null)

  const recruiterLogoKey = profile && role === 'recruiter' && 'logo_url' in profile ? (profile as RecruiterProfileResponse).logo_url : null

  useEffect(() => {
    if (!recruiterLogoKey) {
      setRecruiterLogoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return null
      })
      return
    }
    let blobUrl: string | null = null
    setRecruiterLogoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    filesApi
      .getLogoImageUrl(recruiterLogoKey)
      .then((url) => {
        blobUrl = url
        setRecruiterLogoUrl(url)
      })
      .catch(() => setRecruiterLogoUrl(null))
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl)
    }
  }, [recruiterLogoKey])

  const handleLogout = () => {
    logout()
    navigate('/login')
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo - всегда видимый */}
        <Link
          to="/"
          className="group shrink-0 rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 px-3 py-2 sm:px-5 sm:py-2.5 shadow-sm transition-all duration-300 hover:border-indigo-400 hover:shadow-md hover:from-indigo-100 hover:to-blue-100"
          onClick={() => setMobileMenuOpen(false)}
          title="JumpY - платформа стажировок"
        >
          <span className="inline-flex gap-0.5 text-base sm:text-xl md:text-2xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-indigo-600 via-purple-500 to-blue-500 bg-clip-text whitespace-nowrap">
            {['J', 'u', 'm', 'p', 'Y'].map((ch, idx) => (
              <span
                key={ch + idx}
                className="inline-block transition-all duration-300 ease-out group-hover:scale-110"
                style={{ transitionDelay: `${idx * 30}ms` }}
              >
                {ch}
              </span>
            ))}
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden sm:flex sm:items-center sm:gap-6 flex-1">
          <div className="flex items-center gap-1 border-l border-slate-200 pl-6">
            <Link
              to="/"
              className="rounded px-3 py-2 text-sm font-medium text-indigo-600 ring-1 ring-indigo-600/20"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.vacancies')}
            </Link>
            <Link
              to="/blog"
              className="rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.blog')}
            </Link>
            <Link
              to="/career-ai"
              className="rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.careerAi')}
            </Link>
            {isAuthenticated && (
              <Link
                to="/career-chat"
                className="rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.careerChat')}
              </Link>
            )}
            {isAuthenticated && role === 'student' && (
              <Link
                to="/student/recommendations"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                {t('nav.recommendations')}
              </Link>
            )}
            {isAuthenticated && role === 'recruiter' && (
              <Link
                to="/recruiter/jobs/new"
                className="rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.postJob')}
              </Link>
            )}
          </div>
        </div>

        {/* Desktop Right Section */}
        <div className="hidden sm:flex sm:items-center sm:gap-3">
          <div className="flex rounded-lg border border-slate-200 p-0.5">
            {locales.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={`rounded-md px-2 py-1 text-xs font-medium transition sm:px-2.5 ${
                  locale === loc
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`}
                title={localeLabels[loc]}
              >
                {localeLabels[loc]}
              </button>
            ))}
          </div>
          {isAuthenticated ? (
            <>
              <Link
                to={role === 'student' ? '/student' : '/recruiter'}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-slate-600 transition hover:border-indigo-300 hover:bg-slate-50"
                title={email ?? ''}
              >
                {role === 'recruiter' && recruiterLogoUrl ? (
                  <img src={recruiterLogoUrl} alt="" className="h-full w-full object-cover" />
                ) : role === 'recruiter' ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </Link>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {role ? t(`roles.${role}`) : ''}
              </span>
              <Link
                to={role === 'student' ? '/student' : '/recruiter'}
                className="text-sm font-medium text-slate-700 transition hover:text-indigo-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.cabinet')}
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" size="sm">{t('nav.login')}</Button>
              </Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="sm">{t('nav.register')}</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex sm:hidden items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? t('common.close') : t('common.menu')}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu - Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 sm:hidden space-y-3">
          <Link
            to="/"
            className="block rounded px-3 py-2 text-sm font-medium text-indigo-600 ring-1 ring-indigo-600/20"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t('nav.vacancies')}
          </Link>
          <Link
            to="/blog"
            className="block rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t('nav.blog')}
          </Link>
          <Link
            to="/career-ai"
            className="block rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t('nav.careerAi')}
          </Link>
          {isAuthenticated && (
            <Link
              to="/career-chat"
              className="block rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.careerChat')}
            </Link>
          )}
          {isAuthenticated && role === 'student' && (
            <Link
              to="/student/recommendations"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {t('nav.recommendations')}
            </Link>
          )}
          {isAuthenticated && role === 'recruiter' && (
            <Link
              to="/recruiter/jobs/new"
              className="block rounded px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.postJob')}
            </Link>
          )}
          
          <div className="border-t border-slate-200 pt-3 space-y-3">
            <div className="flex rounded-lg border border-slate-200 p-0.5">
              {locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  className={`rounded-md px-2 py-1 text-xs font-medium transition flex-1 ${
                    locale === loc
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                  }`}
                  title={localeLabels[loc]}
                >
                  {localeLabels[loc]}
                </button>
              ))}
            </div>

            {isAuthenticated ? (
              <>
                <Link
                  to={role === 'student' ? '/student' : '/recruiter'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-10 items-center gap-3 rounded px-3 py-2 text-slate-700 hover:bg-slate-100"
                  title={email ?? ''}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-slate-600">
                    {role === 'recruiter' && recruiterLogoUrl ? (
                      <img src={recruiterLogoUrl} alt="" className="h-full w-full object-cover" />
                    ) : role === 'recruiter' ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-700">Кабинет</p>
                    <p className="text-xs text-slate-500 truncate">{role ? t(`roles.${role}`) : ''}</p>
                  </div>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="w-full justify-center"
                >
                  {t('nav.logout')}
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block">
                  <Button variant="ghost" size="sm" className="w-full justify-center">{t('nav.login')}</Button>
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block">
                  <Button variant="primary" size="sm" className="w-full justify-center">{t('nav.register')}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
