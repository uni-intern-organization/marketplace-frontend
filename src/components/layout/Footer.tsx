import { Link } from 'react-router-dom'
import { useLocale } from '../../contexts/LocaleContext'

export function Footer() {
  const { t } = useLocale()
  const footerSections = [
    {
      title: t('footer.vacancies'),
      links: [
        { to: '/', label: t('footer.allVacancies') },
        { to: '/jobs', label: t('footer.searchInternships') },
      ],
    },
    {
      title: t('footer.forRecruiters'),
      links: [
        { to: '/recruiter/jobs', label: t('footer.myVacancies') },
        { to: '/recruiter/jobs/new', label: t('footer.postVacancy') },
        { to: '/recruiter/applications', label: t('footer.applications') },
      ],
    },
    {
      title: t('footer.about'),
      links: [
        { to: '/', label: t('footer.main') },
        { to: '/blog', label: t('footer.blog') },
        { to: '/login', label: t('footer.login') },
        { to: '/register', label: t('footer.register') },
      ],
    },
  ]

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="text-lg font-bold text-indigo-600">
              jumpy
            </Link>
            <p className="mt-2 text-sm text-slate-600">
              {t('footer.description')}
            </p>
          </div>
          {footerSections.map(section => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {section.links.map(link => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-600 transition hover:text-indigo-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} jumpy. {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
