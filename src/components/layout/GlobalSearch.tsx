import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { publicApi } from '../../api/client'
import { useLocale } from '../../contexts/LocaleContext'

interface GlobalSearchItem {
  type: string
  id: string
  title: string
  description?: string
  subtitle?: string
}

interface GlobalSearchResponse {
  vacancies: GlobalSearchItem[]
  freelance: GlobalSearchItem[]
  hackathons: GlobalSearchItem[]
  companies: GlobalSearchItem[]
}

interface GlobalSearchProps {
  className?: string
}

export function GlobalSearch({ className = '' }: GlobalSearchProps) {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState<GlobalSearchResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!query.trim()) {
      setResults(null)
      return
    }
    const id = window.setTimeout(() => {
      setLoading(true)
      publicApi
        .get<GlobalSearchResponse>(`/api/search?q=${encodeURIComponent(query.trim())}&limit=3`)
        .then(({ data }) => setResults(data))
        .catch(() => setResults(null))
        .finally(() => setLoading(false))
    }, 300)
    return () => window.clearTimeout(id)
  }, [query])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(true)
        wrapRef.current?.querySelector('input')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (item: GlobalSearchItem) => {
    setOpen(false)
    setQuery('')
    if (item.type === 'vacancy') navigate(`/jobs/${item.id}`)
    else if (item.type === 'freelance') navigate(`/freelance/${item.id}`)
    else if (item.type === 'hackathon') navigate(`/hackathons/${item.id}`)
    else if (item.type === 'company') navigate(`/jobs?q=${encodeURIComponent(item.title)}`)
  }

  const sections = results
    ? [
        { key: 'vacancies', label: t('nav.vacancies'), items: results.vacancies },
        { key: 'freelance', label: t('nav.freelance'), items: results.freelance },
        { key: 'hackathons', label: t('nav.hackathons'), items: results.hackathons },
      ]
    : []

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false)
            if (e.key === 'Enter' && query.trim()) {
              e.preventDefault()
              setOpen(false)
              navigate(`/jobs?q=${encodeURIComponent(query.trim())}`)
            }
          }}
          placeholder={t('home.searchPlaceholder')}
          className="workspace-search-input h-10 w-full min-w-[200px] max-w-md rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white pl-10 pr-10 text-sm focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-light)]"
          aria-label={t('search.placeholder')}
          aria-expanded={open}
        />
        {query && <button type="button" className="workspace-search-clear" onClick={() => { setQuery(''); setResults(null); setOpen(false) }} aria-label="Очистить поиск"><X size={15} /></button>}
      </div>
      {open && query.trim() && (
        <div className="workspace-search-results absolute left-0 right-0 top-full z-50 mt-2 max-h-[420px] w-full min-w-[320px] overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white shadow-lg">
          {loading && <p className="p-4 text-sm text-[var(--color-text-muted)]">{t('common.loading')}</p>}
          {!loading && sections.every((s) => s.items.length === 0) && (
            <p className="p-4 text-sm text-[var(--color-text-muted)]">{t('common.noResults')}</p>
          )}
          {sections.map(
            (section) =>
              section.items.length > 0 && (
                <div key={section.key} className="border-b border-[var(--color-border)] last:border-0">
                  <p className="px-4 py-2 text-xs font-semibold uppercase text-[var(--color-text-muted)]">{section.label}</p>
                  {section.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item)}
                      className="flex w-full flex-col px-4 py-2 text-left hover:bg-[var(--color-bg)] focus-visible:bg-[var(--color-bg)] focus-visible:outline-none"
                    >
                      <span className="text-sm font-medium text-[var(--color-heading)]">{item.title}</span>
                      {(item.subtitle || item.description) && (
                        <span className="text-xs text-[var(--color-text-muted)]">{item.subtitle || item.description}</span>
                      )}
                    </button>
                  ))}
                </div>
              ),
          )}
          {query.trim() && (
            <button
              type="button"
              className="w-full px-4 py-3 text-left text-sm text-[var(--color-primary)] hover:bg-[var(--color-bg)]"
              onClick={() => {
                setOpen(false)
                navigate(`/jobs?q=${encodeURIComponent(query.trim())}`)
              }}
            >
              {t('home.recommendationsLink')} «{query.trim()}»
            </button>
          )}
        </div>
      )}
    </div>
  )
}
