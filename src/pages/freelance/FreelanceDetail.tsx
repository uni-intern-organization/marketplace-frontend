import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { freelanceApi } from '../../api'
import type { FreelanceTask } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { PageLoading } from '../../components/ui/Loading'
import { Button } from '../../components/ui/Button'
import { GuestTeaser } from '../../components/GuestTeaser'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import type { FreelanceProposal } from '../../api/freelance'
import { ApiError } from '../../api/client'

export function FreelanceDetail() {
  const { id } = useParams<{ id: string }>()
  const { role, isAuthenticated } = useAuth()
  const { t } = useLocale()
  const [task, setTask] = useState<FreelanceTask | null>(null)
  const [loading, setLoading] = useState(true)
  const [applyOpen, setApplyOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [bid, setBid] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [existingProposal, setExistingProposal] = useState<FreelanceProposal | null>(null)

  useEffect(() => {
    if (!id) return
    freelanceApi
      .get(id)
      .then(({ data }) => setTask(data))
      .catch(() => setTask(null))
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!id || role !== 'student') return
    freelanceApi.listProposals(id)
      .then(({ data }) => setExistingProposal(data.proposals?.[0] ?? null))
      .catch(() => setExistingProposal(null))
  }, [id, role])

  const handlePropose = async () => {
    if (!id) return
    setSubmitting(true)
    try {
      const proposal = [message.trim(), bid.trim() ? `${t('freelance.bidAmount')}: ${bid} ₸` : ''].filter(Boolean).join('\n')
      await freelanceApi.propose(id, proposal || t('freelance.defaultProposal'))
      toast.success(t('freelance.proposalSent'))
      setExistingProposal({
        id: 'pending',
        task_id: id,
        student_id: '',
        message: proposal,
        status: 'pending',
        created_at: new Date().toISOString(),
      })
      setApplyOpen(false)
    } catch (error) {
      if (error instanceof ApiError && error.code === 'proposal_exists') {
        setExistingProposal({
          id: 'existing',
          task_id: id,
          student_id: '',
          message: '',
          status: 'pending',
          created_at: new Date().toISOString(),
        })
        setApplyOpen(false)
        toast.error('Вы уже отправили предложение на эту задачу')
      } else {
        toast.error(error instanceof Error ? error.message : t('profile.saveError'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageLoading />
  if (!task) return <p>{t('common.noResults')}</p>

  return (
    <Card className="editorial-detail-card">
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <GuestTeaser isGuest={!isAuthenticated} title={t('guest.needAuthTitle')}>
        <p className="mt-2 text-slate-600">{task.description}</p>
        <p className="mt-4 text-lg font-semibold text-indigo-600">{task.budget_kzt.toLocaleString()} ₸</p>
        <p className="text-sm text-slate-500">{t('freelance.escrow')}: {task.escrow_status}</p>
      </GuestTeaser>
      {isAuthenticated && role === 'student' && task.status === 'open' && (
        <Button className="mt-6" disabled={Boolean(existingProposal)} onClick={() => setApplyOpen(true)}>
          {existingProposal ? `Предложение отправлено · ${existingProposal.status}` : t('freelance.apply')}
        </Button>
      )}
      <Modal isOpen={applyOpen} onClose={() => setApplyOpen(false)} title={t('freelance.applyModalTitle')}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">{t('freelance.proposalMessage')}</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="mt-1 w-full rounded border px-3 py-2 text-sm" />
          </div>
          <Input label={t('freelance.bidAmount')} type="number" value={bid} onChange={(e) => setBid(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setApplyOpen(false)}>{t('common.cancel')}</Button>
            <Button loading={submitting} onClick={handlePropose}>{t('freelance.apply')}</Button>
          </div>
        </div>
      </Modal>
    </Card>
  )
}
