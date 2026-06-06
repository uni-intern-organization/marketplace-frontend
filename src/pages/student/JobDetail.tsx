import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, applicationsApi, aiApi, filesApi } from '../../api'
import type { Vacancy } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { PageLoading } from '../../components/ui/Loading'
import { Chip } from '../../components/ui/Chip'
import { Avatar } from '../../components/ui/Avatar'
import { parseSkills } from '../../utils/helpers'
import { GuestTeaser } from '../../components/GuestTeaser'
import { VacancyReviewsSection } from '../../components/vacancy/VacancyReviewsSection'

type JobTab = 'description' | 'company' | 'similar'

export function JobDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { userId, isAuthenticated, profile } = useAuth()
  const { t } = useLocale()
  const [job, setJob] = useState<Vacancy | null>(null)
  const [similar, setSimilar] = useState<Vacancy[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<JobTab>('description')
  const [coverLetter, setCoverLetter] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [applyOpen, setApplyOpen] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [applied, setApplied] = useState(false)

  useEffect(() => {
    if (!id) return
    vacanciesApi.getById(id).then(({ data }) => setJob(data)).catch(() => setJob(null)).finally(() => setLoading(false))
    vacanciesApi.list({ limit: 4 }).then(({ data }) => setSimilar(data.filter((v) => v.id !== id).slice(0, 4))).catch(() => {})
    if (isAuthenticated) {
      applicationsApi.list().then(({ data }) => setApplied(data.some((a) => a.vacancy_id === id))).catch(() => {})
    }
  }, [id, isAuthenticated])

  useEffect(() => {
    if (!isAuthenticated || !id) return
    vacanciesApi.listFavorites().then(({ data }) => setIsFavorite(data.vacancies.some((v) => v.id === id))).catch(() => {})
  }, [id, isAuthenticated])

  const toggleFavorite = async () => {
    if (!id || !isAuthenticated) return
    try {
      if (isFavorite) { await vacanciesApi.removeFavorite(id); setIsFavorite(false) }
      else { await vacanciesApi.addFavorite(id); setIsFavorite(true) }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const generateCoverLetter = async () => {
    if (!job) return
    setAiLoading(true)
    try {
      const profileText = profile && 'skills' in profile ? [profile.bio, profile.skills, profile.education].filter(Boolean).join('\n') : ''
      const { data } = await aiApi.coverLetter(profileText, `${job.title}\n${job.description}`)
      setCoverLetter(data.cover_letter)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setAiLoading(false)
    }
  }

  const handleApply = async () => {
    if (!job || !userId) { navigate('/login'); return }
    setSubmitting(true)
    try {
      await applicationsApi.create({ recruiter_id: job.recruiter_id, vacancy_id: job.id, cover_letter: coverLetter || undefined })
      toast.success(t('jobs.applicationSent'))
      setApplyOpen(false)
      setApplied(true)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('jobs.applicationError'))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !job) return <PageLoading />

  const skills = parseSkills(job.required_skills)
  const studentProfile = profile && 'full_name' in profile ? profile as import('../../types').StudentProfileResponse : null

  return (
    <div className="editorial-detail grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="editorial-detail-main">
        <div className="mb-4 flex flex-wrap gap-2">
          {job.company_verified && <Badge variant="success">Верифицирован</Badge>}
          {job.listing_tier === 'premium' && <Badge variant="warning">Premium</Badge>}
          {skills.map((s) => <Badge key={s}>{s}</Badge>)}
        </div>
        <h1 className="text-3xl font-bold text-[var(--color-heading)]">{job.title}</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">{job.company_name} · {job.location} · {job.employment_type}</p>
        <div className="mt-4 flex gap-2">
          {(['description', 'company', 'similar'] as const).map((tabId) => (
            <Chip key={tabId} active={tab === tabId} onClick={() => setTab(tabId)}>
              {tabId === 'description' ? t('jobs.tabDescription') : tabId === 'company' ? t('jobs.tabCompany') : t('jobs.similar')}
            </Chip>
          ))}
        </div>
        <GuestTeaser isGuest={!isAuthenticated} title={t('guest.needAuthTitle')}>
          {tab === 'description' && <div className="mt-6 whitespace-pre-wrap text-[var(--color-text)]">{job.description || '—'}</div>}
          {tab === 'company' && <p className="mt-6 text-[var(--color-text)]">{job.company_name} — {t('jobs.companyInfoPlaceholder')}</p>}
          {tab === 'similar' && (
            <ul className="mt-6 space-y-2">{similar.map((v) => <li key={v.id}><Link to={`/jobs/${v.id}`} className="text-[var(--color-primary)]">{v.title}</Link></li>)}</ul>
          )}
        </GuestTeaser>
      </div>

      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-[var(--radius-md)] bg-[var(--color-bg-muted)] p-6">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt>{t('employment.anyType')}</dt><dd>{job.employment_type}</dd></div>
            <div className="flex justify-between"><dt>{t('jobs.experienceFrom')}</dt><dd>{job.min_experience_years}</dd></div>
          </dl>
          {isAuthenticated ? (
            <Button className="mt-6 w-full" disabled={applied} onClick={() => setApplyOpen(true)}>
              {applied ? t('jobs.applied') : t('jobs.apply')}
            </Button>
          ) : (
            <Link to="/login" className="mt-6 block"><Button className="w-full">{t('jobs.applyLoginCta')}</Button></Link>
          )}
          <Button variant="outline" className="mt-2 w-full" onClick={toggleFavorite}>{isFavorite ? t('jobs.unfavorite') : t('jobs.favorite')}</Button>
        </div>
      </aside>

      <div className="lg:col-span-2">
        <VacancyReviewsSection vacancyId={job.id} />
      </div>

      <Modal isOpen={applyOpen} onClose={() => setApplyOpen(false)} title={t('jobs.applyModalTitle')}>
        <div className="space-y-4">
          <div className="rounded-lg border border-dashed p-4">
            <p className="text-sm font-medium">Резюме</p>
            <input type="file" accept=".pdf,.doc,.docx" className="mt-2 text-sm" onChange={(e) => e.target.files?.[0] && filesApi.uploadResume(e.target.files[0]).then(() => toast.success('OK')).catch(() => toast.error('Error'))} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">{t('jobs.coverLetter')}</label>
              <Button variant="ghost" size="sm" loading={aiLoading} onClick={generateCoverLetter}>{t('jobs.generateCoverLetter')}</Button>
            </div>
            <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} rows={5} maxLength={2000} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
            <p className="text-right text-xs text-[var(--color-text-muted)]">{coverLetter.length}/2000</p>
          </div>
          {studentProfile && (
            <div className="flex items-center gap-3 rounded-lg bg-[var(--color-bg)] p-3">
              <Avatar name={studentProfile.full_name} size="md" />
              <div>
                <p className="font-medium">{studentProfile.full_name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{studentProfile.education}</p>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setApplyOpen(false)}>{t('common.cancel')}</Button>
            <Button onClick={handleApply} loading={submitting}>{t('jobs.apply')}</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
