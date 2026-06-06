import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { freelanceApi, type FreelanceProposal, type FreelanceSubmission } from '../../api'
import type { FreelanceTask } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { Badge } from '../../components/ui/Badge'

export function FreelanceTaskManage() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [task, setTask] = useState<FreelanceTask | null>(null)
  const [proposals, setProposals] = useState<FreelanceProposal[]>([])
  const [loading, setLoading] = useState(true)
  const [submission, setSubmission] = useState<FreelanceSubmission | null>(null)
  const [revisionNote, setRevisionNote] = useState('')

  const load = () => {
    if (!id) return
    Promise.all([
      freelanceApi.get(id),
      freelanceApi.listProposals(id).catch(() => ({ data: { proposals: [] } })),
      freelanceApi.getSubmission(id).catch(() => ({ data: { submission: null } })),
    ])
      .then(([taskRes, propRes, submissionRes]) => {
        setTask(taskRes.data)
        setProposals(propRes.data.proposals)
        setSubmission(submissionRes.data.submission)
      })
      .catch(() => setTask(null))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [id])

  const updateProposal = async (proposalId: string, status: 'accepted' | 'rejected') => {
    try {
      await freelanceApi.updateProposal(proposalId, status)
      toast.success(status === 'accepted' ? t('freelance.proposalAccepted') : t('freelance.proposalRejected'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const complete = async () => {
    if (!id) return
    try {
      await freelanceApi.complete(id)
      toast.success(t('freelance.completed'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const reviewSubmission = async (status: 'accepted' | 'revision_requested') => {
    if (!submission) return
    try {
      await freelanceApi.reviewSubmission(submission.id, status, revisionNote.trim() || undefined)
      toast.success(status === 'accepted' ? 'Результат принят' : 'Правки отправлены студенту')
      setRevisionNote('')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  if (loading) return <PageLoading />
  if (!task) return <p>{t('common.noResults')}</p>

  return (
      <div className="space-y-6">
        <Link to="/recruiter/freelance" className="text-sm text-indigo-600 hover:underline">{t('common.back')}</Link>
        <h1 className="text-2xl font-bold">{task.title}</h1>
        <Badge>{task.status}</Badge>
        <Card>
          <p className="text-slate-600">{task.description}</p>
          <p className="mt-4 font-semibold">{task.budget_kzt.toLocaleString()} ₸</p>
        </Card>
        <Card>
          <h2 className="font-semibold">{t('freelance.proposals')}</h2>
          {proposals.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">{t('freelance.proposalsHint')}</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {proposals.map((p) => (
                <li key={p.id} className="rounded-lg border border-slate-200 p-3">
                  <p className="text-sm text-slate-600">{p.message}</p>
                  <p className="mt-1 text-xs text-slate-400">{p.status}</p>
                  {p.status === 'pending' && (
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" onClick={() => updateProposal(p.id, 'accepted')}>{t('freelance.acceptProposal')}</Button>
                      <Button size="sm" variant="outline" onClick={() => updateProposal(p.id, 'rejected')}>{t('freelance.rejectProposal')}</Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
        {task.status === 'submitted' && (
          <Card className="space-y-3">
            <h2 className="font-semibold">Результат работы</h2>
            <p className="text-sm text-slate-600">{submission?.student_note || 'Комментарий не указан'}</p>
            <textarea value={revisionNote} onChange={(e) => setRevisionNote(e.target.value)} rows={3} placeholder="Что нужно исправить" className="w-full rounded border px-3 py-2 text-sm" />
            <div className="flex gap-2">
              <Button onClick={() => reviewSubmission('accepted')}>Принять результат</Button>
              <Button variant="outline" disabled={!revisionNote.trim()} onClick={() => reviewSubmission('revision_requested')}>Запросить правки</Button>
              <Button variant="outline" onClick={complete}>{t('freelance.complete')}</Button>
            </div>
          </Card>
        )}
      </div>
  )
}
