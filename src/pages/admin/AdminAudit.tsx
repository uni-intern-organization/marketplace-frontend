import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { adminApi } from '../../api'
import type { AuditEntry } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

export function AdminAudit() {
  const { t } = useLocale()
  const [entries, setEntries] = useState<AuditEntry[]>([])
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)

  const load = (off: number) => {
    setLoading(true)
    adminApi
      .getAuditLog(off)
      .then(({ data }) => setEntries(data.entries))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load(offset)
  }, [offset])

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.auditTitle')}</h1>
        {loading ? (
          <PageLoading />
        ) : entries.length === 0 ? (
          <p className="text-slate-500">{t('admin.auditEmpty')}</p>
        ) : (
          <ul className="space-y-2">
            {entries.map((e) => (
              <li key={e.id}>
                <Card className="text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-medium">{e.action}</span>
                    <span className="text-slate-500">{e.created_at}</span>
                  </div>
                  <p className="text-slate-600">{e.entity_type}{e.entity_id ? ` · ${e.entity_id}` : ''}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}
        <div className="flex gap-2">
          <Button variant="outline" disabled={offset === 0} onClick={() => setOffset(Math.max(0, offset - 50))}>
            {t('common.back')}
          </Button>
          <Button variant="outline" onClick={() => setOffset(offset + 50)}>
            {t('admin.loadMore')}
          </Button>
        </div>
      </div>
    </RoleLayout>
  )
}
