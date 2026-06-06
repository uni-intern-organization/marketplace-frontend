import { useEffect, useState, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { freelanceApi } from '../../api'
import type { FreelanceTask } from '../../types'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Chip } from '../../components/ui/Chip'
import { useLocale } from '../../contexts/LocaleContext'
import { CatalogPageHeader } from '../../components/banners/CatalogPageHeader'
import { Input } from '../../components/ui/Input'

const CATEGORIES = ['development', 'design', 'marketing', 'copywriting', 'analytics', 'video', 'translation', 'smm', 'other']

export function BrowseFreelance() {
  const { t } = useLocale()
  const { pathname } = useLocation()
  const inCabinet = pathname.startsWith('/student')
  const [tasks, setTasks] = useState<FreelanceTask[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('')
  const [minBudget, setMinBudget] = useState('')
  const [maxBudget, setMaxBudget] = useState('')

  useEffect(() => {
    freelanceApi.list(category || undefined, Number(minBudget) || undefined, Number(maxBudget) || undefined).then(({ data }) => setTasks(data)).catch(() => setTasks([])).finally(() => setLoading(false))
  }, [category, minBudget, maxBudget])

  const urgent = useMemo(() => tasks.filter((t) => t.deadline && new Date(t.deadline).getTime() - Date.now() < 48 * 3600 * 1000), [tasks])

  const titleRow = (
    <div>
      <p className="catalog-kicker">Проекты · Портфолио · Доход</p>
      <h1 className={inCabinet ? 'text-2xl font-bold text-[var(--color-heading)]' : undefined}>{t('freelance.title')}</h1>
    </div>
  )

  const content = (
    <>
      {!inCabinet && (
        <CatalogPageHeader placement="freelance_inline" sidebarWidth={256}>
          {titleRow}
        </CatalogPageHeader>
      )}
      <div className="catalog-layout flex gap-6">
        <aside className="catalog-filters hidden w-64 shrink-0 lg:block">
          <h2 className="mb-3 font-semibold">{t('freelance.category')}</h2>
          <div className="flex flex-col gap-2">
            <Chip active={!category} onClick={() => setCategory('')}>{t('common.all') || 'Все'}</Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Chip>
            ))}
          </div>
          <div className="mt-5 space-y-2">
            <Input type="number" label="Бюджет от" value={minBudget} onChange={(e) => setMinBudget(e.target.value)} />
            <Input type="number" label="Бюджет до" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)} />
          </div>
        </aside>
        <div className="min-w-0 flex-1 space-y-6">
          {inCabinet && titleRow}
        {loading ? <PageLoading /> : !tasks.length ? <EmptyState title={t('freelance.noTasks')} /> : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <div key={task.id}>
                <Link to={`/freelance/${task.id}`} className={`editorial-market-card block rounded-[var(--radius-md)] border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${urgent.some((u) => u.id === task.id) ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]'}`}>
                  <p className="text-xs uppercase text-[var(--color-text-muted)]">{task.category}</p>
                  <h3 className="mt-1 line-clamp-2 font-semibold">{task.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-[var(--color-text-muted)]">{task.description}</p>
                  <p className="mt-4 text-xl font-bold text-[var(--color-primary)]">₸ {task.budget_kzt.toLocaleString('ru-RU')}</p>
                  {task.deadline && <p className="text-xs text-[var(--color-text-muted)]">до {new Date(task.deadline).toLocaleDateString('ru-RU')}</p>}
                </Link>
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
    </>
  )

  if (inCabinet) return <RoleLayout role="student">{content}</RoleLayout>
  return content
}
