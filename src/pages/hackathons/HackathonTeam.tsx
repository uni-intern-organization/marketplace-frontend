import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi, type TeamJoinRequest } from '../../api'
import type { Hackathon } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function HackathonTeam() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [hackathon, setHackathon] = useState<Hackathon | null>(null)
  const [teamName, setTeamName] = useState('')
  const [inviteCode, setInviteCode] = useState<string | null>(null)
  const [joinTeamId, setJoinTeamId] = useState('')
  const [joinMessage, setJoinMessage] = useState('')
  const [requests, setRequests] = useState<TeamJoinRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    if (!id) return
    Promise.all([
      hackathonsApi.get(id),
      hackathonsApi.listTeamRequests(id).catch(() => ({ data: { requests: [] } })),
    ])
      .then(([h, r]) => {
        setHackathon(h.data)
        setRequests(r.data.requests)
      })
      .finally(() => setLoading(false))
  }, [id])

  const createTeam = async () => {
    if (!id || !teamName.trim()) return
    setCreating(true)
    try {
      const { data } = await hackathonsApi.createTeam(id, teamName.trim())
      setInviteCode(data.invite_code)
      toast.success(t('hackathonTeam.created'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setCreating(false)
    }
  }

  const requestJoin = async () => {
    if (!id || !joinTeamId.trim()) return
    try {
      await hackathonsApi.requestJoinTeam(id, joinTeamId.trim(), joinMessage.trim())
      toast.success(t('hackathonTeam.joinRequested'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const respondRequest = async (requestId: string, accept: boolean) => {
    if (!id) return
    try {
      await hackathonsApi.respondTeamRequest(id, requestId, accept)
      const { data } = await hackathonsApi.listTeamRequests(id)
      setRequests(data.requests)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  if (loading) return <PageLoading />
  if (!hackathon) return <p>{t('common.noResults')}</p>

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link to={`/hackathons/${id}`} className="text-sm text-violet-600 hover:underline">{t('common.back')}</Link>
      <h1 className="text-2xl font-bold">{t('hackathonTeam.title')}</h1>
      <p className="text-slate-600">{hackathon.title}</p>

      <Card className="space-y-4">
        <h2 className="font-semibold">{t('hackathonTeam.create')}</h2>
        <Input label={t('hackathonTeam.name')} value={teamName} onChange={(e) => setTeamName(e.target.value)} />
        <Button onClick={createTeam} loading={creating}>{t('hackathonTeam.create')}</Button>
        {inviteCode && (
          <div className="rounded-lg bg-violet-50 p-4">
            <p className="text-sm font-medium">{t('hackathonTeam.inviteCode')}</p>
            <p className="mt-1 font-mono text-lg">{inviteCode}</p>
          </div>
        )}
      </Card>

      <Card className="space-y-4">
        <h2 className="font-semibold">{t('hackathonTeam.joinTeam')}</h2>
        <Input label={t('hackathonTeam.teamId')} value={joinTeamId} onChange={(e) => setJoinTeamId(e.target.value)} />
        <Input label={t('hackathonTeam.joinMessage')} value={joinMessage} onChange={(e) => setJoinMessage(e.target.value)} />
        <Button variant="outline" onClick={requestJoin}>{t('hackathonTeam.requestJoin')}</Button>
      </Card>

      {requests.length > 0 && (
        <Card>
          <h2 className="font-semibold">{t('hackathonTeam.pendingRequests')}</h2>
          <ul className="mt-4 space-y-3">
            {requests.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 border-b pb-2 text-sm">
                <span>{r.message ?? r.student_id}</span>
                {r.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => respondRequest(r.id, true)}>{t('admin.approve')}</Button>
                    <Button size="sm" variant="outline" onClick={() => respondRequest(r.id, false)}>{t('admin.reject')}</Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}
