import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { freelanceApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function PostFreelanceTask() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState(10000)
  const [category, setCategory] = useState('design')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await freelanceApi.create({
        title,
        description,
        category,
        budget_kzt: budget,
        deadline: new Date(Date.now() + 7 * 86400000).toISOString(),
      })
      toast.success(t('freelance.created'))
      navigate('/recruiter/freelance')
    } catch {
      toast.error(t('profile.saveError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">{t('freelance.postTask')}</h1>
      <Input label={t('jobs.title')} value={title} onChange={(e) => setTitle(e.target.value)} required />
      <Input label={t('jobs.description')} value={description} onChange={(e) => setDescription(e.target.value)} />
      <Input label={t('freelance.budget')} type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
      <Input label={t('freelance.category')} value={category} onChange={(e) => setCategory(e.target.value)} />
      <Button type="submit" disabled={loading}>{t('common.save')}</Button>
    </form>
  )
}
