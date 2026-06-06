import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi } from '../../api'
import type { HackathonCriterion, HackathonSubmission } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function HackathonJury() {
  const { id } = useParams<{ id: string }>()
  const { t } = useLocale()
  const [criteria, setCriteria] = useState<HackathonCriterion[]>([])
  const [submissions, setSubmissions] = useState<HackathonSubmission[]>([])
  const [selectedSub, setSelectedSub] = useState<string>('')
  const [scores, setScores] = useState<Record<string, number>>({})
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    Promise.all([
      hackathonsApi.listCriteria(id),
      hackathonsApi.listSubmissions(id),
    ])
      .then(([c, s]) => {
        setCriteria(c.data.criteria)
        setSubmissions(s.data.submissions)
        if (s.data.submissions[0]) setSelectedSub(s.data.submissions[0].id!)
      })
      .finally(() => setLoading(false))
  }, [id])

  const saveScores = async () => {
    if (!id || !selectedSub) return
    setSaving(true)
    try {
      const payload = criteria.map((c) => ({
        submission_id: selectedSub,
        criterion_id: c.id,
        score: scores[c.id] ?? 0,
        comment,
      }))
      await hackathonsApi.submitScores(id, payload)
      toast.success(t('common.save'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <PageLoading />

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to={`/recruiter/hackathons/${id}/judging`} className="text-sm text-violet-600 hover:underline">{t('common.back')}</Link>
      <h1 className="text-2xl font-bold">{t('hackathons.jury')}</h1>

      <Card className="space-y-3">
        <label className="text-sm font-medium">Project</label>
        <select className="w-full rounded border px-3 py-2 text-sm" value={selectedSub} onChange={(e) => setSelectedSub(e.target.value)}>
          {submissions.map((s) => (
            <option key={s.id} value={s.id}>{s.label || s.id?.slice(0, 8)}</option>
          ))}
        </select>
        {criteria.map((c) => (
          <Input
            key={c.id}
            type="number"
            min={0}
            max={10}
            label={`${c.name} (${c.weight_percent}%)`}
            value={scores[c.id] ?? 0}
            onChange={(e) => setScores((prev) => ({ ...prev, [c.id]: Number(e.target.value) || 0 }))}
          />
        ))}
        <Input label="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />
        <Button onClick={saveScores} loading={saving}>{t('common.save')}</Button>
      </Card>
    </div>
  )
}
