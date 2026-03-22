import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { invitationsApi } from '../../api'
import type { Invitation } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDateTime } from '../../utils/helpers'

export function StudentInvitations() {
  const { t } = useLocale()
  const [list, setList] = useState<Invitation[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    invitationsApi.list().then(({ data }) => setList(data)).catch(() => setList([])).finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleResponse = async (id: string, status: 'accepted' | 'declined') => {
    try {
      await invitationsApi.updateStatus(id, status)
      toast.success(status === 'accepted' ? 'Приглашение принято' : 'Приглашение отклонено')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
    }
  }

  if (loading) return <PageLoading />

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{t('invitations.title')}</h1>
      <div className="mt-6 space-y-4">
        {list.length === 0 ? (
          <EmptyState
            title={t('invitations.noInvitations')}
            description={t('dashboard.invitationsDesc')}
          />
        ) : (
          list.map(inv => (
            <Card key={inv.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  {inv.recruiter_company_name && (
                    <p className="text-sm font-medium text-slate-700">
                      Компания: {inv.recruiter_company_name}
                    </p>
                  )}
                  {inv.vacancy_title && (
                    <p className="mt-1 text-sm text-slate-600">
                      Должность: {inv.vacancy_title}
                    </p>
                  )}
                  {!inv.recruiter_company_name && !inv.vacancy_title && (
                    <p className="text-sm text-slate-500">
                      {t('invitations.fromRecruiter')}: {inv.recruiter_id}
                    </p>
                  )}
                  {inv.message && <p className="mt-2 text-slate-600">{inv.message}</p>}
                  <p className="mt-1 text-xs text-slate-400">{formatDateTime(inv.created_at)}</p>
                  <Badge variant={inv.status === 'pending' ? 'warning' : inv.status === 'accepted' ? 'success' : 'default'} className="mt-2">
                    {inv.status === 'pending' && t('invitations.statusPending')}
                    {inv.status === 'accepted' && t('invitations.statusAccepted')}
                    {inv.status === 'declined' && t('invitations.statusDeclined')}
                  </Badge>
                </div>
                {inv.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleResponse(inv.id, 'accepted')}>
                      {t('invitations.accept')}
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleResponse(inv.id, 'declined')}>
                      {t('invitations.decline')}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
