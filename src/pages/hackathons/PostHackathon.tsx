import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { hackathonsApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Button } from '../../components/ui/Button'

export function PostHackathon() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState('')
  const [theme, setTheme] = useState('')
  const [description, setDescription] = useState('')
  const [prize, setPrize] = useState(100000)
  const [maxTeam, setMaxTeam] = useState(5)
  const [format, setFormat] = useState('team')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await hackathonsApi.create({
        title,
        theme,
        description,
        prize_pool_kzt: prize,
        format,
        max_participants: maxTeam * 10,
        min_participants: 2,
        starts_at: new Date(Date.now() + 14 * 86400000).toISOString(),
        ends_at: new Date(Date.now() + 17 * 86400000).toISOString(),
        registration_deadline: new Date(Date.now() + 10 * 86400000).toISOString(),
      })
      await hackathonsApi.publish(data.id)
      toast.success(t('hackathons.submittedForModeration'))
      navigate('/recruiter/hackathons')
    } catch {
      toast.error(t('profile.saveError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">{t('hackathons.create')}</h1>
      <Input label={t('jobs.title')} value={title} onChange={(e) => setTitle(e.target.value)} required />
      <Input label={t('hackathons.theme')} value={theme} onChange={(e) => setTheme(e.target.value)} />
      <div>
        <label className="text-sm font-medium">{t('jobs.description')}</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="mt-1 w-full rounded border px-3 py-2 text-sm" />
      </div>
      <Input label={t('hackathons.prizePool')} type="number" value={prize} onChange={(e) => setPrize(Number(e.target.value))} />
      <Input label={t('hackathonTeam.maxTeamSize')} type="number" value={maxTeam} onChange={(e) => setMaxTeam(Number(e.target.value))} />
      <Select label={t('hackathons.format')} options={[
        { value: 'team', label: t('hackathons.formatTeam') },
        { value: 'solo', label: t('hackathons.formatSolo') },
      ]} value={format} onChange={(e) => setFormat(e.target.value)} />
      <Button type="submit" disabled={loading}>{t('common.save')}</Button>
    </form>
  )
}
