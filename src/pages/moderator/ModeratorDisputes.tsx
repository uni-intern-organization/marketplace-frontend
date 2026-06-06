import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { freelanceApi, type FreelanceDispute } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'

export function ModeratorDisputes() {
  const { t } = useLocale()
  const [disputes, setDisputes] = useState<FreelanceDispute[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    freelanceApi
      .listDisputes()
      .then(({ data }) => setDisputes(data.disputes ?? []))
      .catch(() => setDisputes([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoading />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('moderator.disputesTitle')}</h1>
      {disputes.length === 0 ? (
        <EmptyState title={t('moderator.noDisputes')} />
      ) : (
        <ul className="space-y-3">
          {disputes.map((d) => (
            <li key={d.id}>
              <Link to={`/moderator/disputes/${d.id}`}>
                <Card className="transition hover:ring-2 hover:ring-indigo-200">
                  <p className="font-medium">{d.reason}</p>
                  <p className="text-xs text-slate-500">{d.status} · {new Date(d.created_at).toLocaleString()}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
