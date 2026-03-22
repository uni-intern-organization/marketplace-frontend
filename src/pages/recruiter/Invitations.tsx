import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { invitationsApi, profileApi } from '../../api'
import type { Invitation } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { PageLoading } from '../../components/ui/Loading'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDateTime } from '../../utils/helpers'

const statusVariant: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'info',
  accepted: 'success',
  declined: 'danger',
}

export function RecruiterInvitations() {
  const { t } = useLocale()
  const [list, setList] = useState<Invitation[]>([])
  const [loading, setLoading] = useState(true)
  const [studentsById, setStudentsById] = useState<Record<string, { id: string; email: string; role: string }>>({})
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await invitationsApi.list()
      setList(data)
      const uniqueStudentIds = Array.from(new Set(data.map(inv => inv.student_id))).filter(Boolean)
      if (uniqueStudentIds.length === 0) {
        setStudentsById({})
        return
      }
      const entries = await Promise.all(
        uniqueStudentIds.map(async (id) => {
          try {
            const { data: user } = await profileApi.getUser(id)
            return [id, user] as const
          } catch {
            return null
          }
        })
      )
      const next: Record<string, { id: string; email: string; role: string }> = {}
      for (const entry of entries) {
        if (entry) {
          const [id, user] = entry
          next[id] = user
        }
      }
      setStudentsById(next)
    } catch {
      setList([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <PageLoading />

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{t('invitations.title')}</h1>
      <div className="mt-6 space-y-4">
        {list.length === 0 ? (
          <EmptyState title={t('invitations.noInvitations')} description={t('dashboard.invitationsDesc')} />
        ) : (
          list.map(inv => (
            <Card key={inv.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <p className="text-sm font-medium text-slate-700">
                    {t('candidates.profileTitle')}: {studentsById[inv.student_id]?.email ?? inv.student_id}
                  </p>
                  {inv.message && <p className="mt-2 text-slate-600">{inv.message}</p>}
                  <p className="mt-1 text-xs text-slate-400">{formatDateTime(inv.created_at)}</p>
                  <Badge variant={statusVariant[inv.status] ?? 'default'} className="mt-2">
                    {inv.status === 'pending' && t('invitations.statusPending')}
                    {inv.status === 'accepted' && t('invitations.statusAccepted')}
                    {inv.status === 'declined' && t('invitations.statusDeclined')}
                  </Badge>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    type="button"
                    className="text-sm font-medium text-indigo-600 hover:underline"
                    onClick={() => navigate(`/recruiter/candidates/${inv.student_id}`, { state: { skipInvitation: true } })}
                  >
                    {t('candidates.profileTitle')}
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

