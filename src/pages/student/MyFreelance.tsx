import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { freelanceApi, filesApi } from '../../api'
import type { FreelanceSubmission } from '../../api/freelance'
import type { FreelanceTask } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'

export function MyFreelance() {
  const { t } = useLocale()
  const [tasks, setTasks] = useState<FreelanceTask[]>([])
  const [loading, setLoading] = useState(true)
  const [submitTaskId, setSubmitTaskId] = useState<string | null>(null)
  const [links, setLinks] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploadedKey, setUploadedKey] = useState('')
  const [submissions, setSubmissions] = useState<Record<string, FreelanceSubmission | null>>({})

  const load = () => {
    setLoading(true)
    freelanceApi
      .listMine()
      .then(async ({ data }) => {
        setTasks(data)
        const entries = await Promise.all(
          data
            .filter((task) => ['in_progress', 'submitted', 'completed'].includes(task.status))
            .map(async (task) => {
              const submission = await freelanceApi.getSubmission(task.id).then((res) => res.data.submission).catch(() => null)
              return [task.id, submission] as const
            }),
        )
        setSubmissions(Object.fromEntries(entries))
      })
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleDispute = async (taskId: string) => {
    const reason = window.prompt(t('freelance.disputeReason'))
    if (!reason) return
    try {
      await freelanceApi.dispute(taskId, reason)
      toast.success(t('freelance.disputeOpened'))
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const { data } = await filesApi.uploadResume(file)
      setUploadedKey(data.object_key)
      toast.success(t('freelance.fileUploaded'))
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('common.noResults'))
    }
    e.target.value = ''
  }

  const submitDeliverable = async (taskId: string) => {
    if (!uploadedKey && !links.trim()) {
      toast.error(t('freelance.deliverableRequired'))
      return
    }
    setSubmitting(true)
    try {
      const note = [comment.trim(), links.trim() ? `Links: ${links.trim()}` : ''].filter(Boolean).join('\n')
      await freelanceApi.submit(taskId, uploadedKey || links.trim(), note || undefined)
      toast.success(t('freelance.deliverableSubmitted'))
      setSubmitTaskId(null)
      setLinks('')
      setComment('')
      setUploadedKey('')
      load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="student">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">{t('sidebar.myFreelance')}</h1>
          <Link to="/student/freelance">
            <Button variant="outline">{t('freelance.browse')}</Button>
          </Link>
        </div>

        {tasks.length === 0 ? (
          <p className="text-slate-500">{t('freelance.noMyTasks')}</p>
        ) : (
          <ul className="space-y-4">
            {tasks.map((task) => (
              <li key={task.id}>
                <Card>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Link to={`/freelance/${task.id}`} className="text-lg font-semibold text-indigo-600 hover:underline">
                        {task.title}
                      </Link>
                      <p className="mt-1 text-sm text-slate-600">{task.budget_kzt.toLocaleString()} ₸</p>
                    </div>
                    <Badge>{task.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{t('freelance.escrow')}: {task.escrow_status}</p>
                  {submissions[task.id]?.revision_note && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                      <strong>Причина возврата:</strong> {submissions[task.id]?.revision_note}
                    </div>
                  )}
                  {['in_progress', 'submitted'].includes(task.status) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSubmitTaskId(task.id)}>
                        {t('freelance.submitDeliverable')}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDispute(task.id)}>
                        {t('freelance.openDispute')}
                      </Button>
                    </div>
                  )}
                  {submitTaskId === task.id && (
                    <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <input ref={fileRef} type="file" className="hidden" onChange={handleFile} />
                      <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                        {t('freelance.uploadFile')}
                      </Button>
                      {uploadedKey && <p className="text-xs text-green-700">{uploadedKey}</p>}
                      <Input label={t('freelance.deliverableLinks')} value={links} onChange={(e) => setLinks(e.target.value)} />
                      <div>
                        <label className="text-sm font-medium">{t('freelance.deliverableComment')}</label>
                        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} className="mt-1 w-full rounded border px-3 py-2 text-sm" />
                      </div>
                      <Button size="sm" loading={submitting} onClick={() => submitDeliverable(task.id)}>
                        {t('freelance.submitDeliverable')}
                      </Button>
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RoleLayout>
  )
}
