import { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { hackathonsApi } from '../../api'
import type { Hackathon } from '../../types'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { Card } from '../../components/ui/Card'
import { useLocale } from '../../contexts/LocaleContext'
import { Pagination, paginateSlice } from '../../components/ui/Pagination'
import { PAGE_SIZE } from '../../utils/constants'

export function BrowseHackathons() {
  const { t } = useLocale()
  const [list, setList] = useState<Hackathon[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    hackathonsApi
      .list()
      .then(({ data }) => setList(data))
      .finally(() => setLoading(false))
  }, [])

  const pageItems = useMemo(() => paginateSlice(list, page, PAGE_SIZE), [list, page])

  if (loading) return <PageLoading />
  if (!list.length) return <EmptyState title={t('hackathons.noEvents')} />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('hackathons.title')}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {pageItems.map((h) => (
          <Link key={h.id} to={`/hackathons/${h.id}`}>
            <Card className="hover:border-violet-300">
              <h3 className="text-lg font-semibold">{h.title}</h3>
              <p className="text-sm text-slate-600">{h.theme}</p>
              <p className="mt-2 font-bold text-violet-600">{h.prize_pool_kzt.toLocaleString()} ₸</p>
            </Card>
          </Link>
        ))}
      </div>
      <Pagination page={page} total={list.length} pageSize={PAGE_SIZE} onChange={setPage} />
    </div>
  )
}
