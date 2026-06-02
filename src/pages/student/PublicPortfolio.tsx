import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { portfolioApi, profileApi } from '../../api'
import type { PortfolioResponse } from '../../types/hackathon'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { PageLoading } from '../../components/ui/Loading'
import { Badge } from '../../components/ui/Badge'
import { Chip } from '../../components/ui/Chip'
import { Avatar } from '../../components/ui/Avatar'

type Tab = 'about' | 'experience' | 'freelance' | 'hackathons' | 'skills'

export function PublicPortfolio() {
  const { id, username } = useParams<{ id?: string; username?: string }>()
  const studentId = id ?? username
  const { t } = useLocale()
  const [profile, setProfile] = useState<{ full_name?: string; bio?: string; skills?: string; education?: string; location?: string; university?: string } | null>(null)
  const [portfolio, setPortfolio] = useState<PortfolioResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('about')

  useEffect(() => {
    if (!studentId) return
    Promise.all([
      profileApi.getStudentPublic(studentId).catch(() => ({ data: { id: studentId, profile: undefined } })),
      portfolioApi.get(studentId).catch(() => ({ data: null })),
    ])
      .then(([userRes, portRes]) => {
        setProfile((userRes.data.profile as typeof profile) ?? null)
        setPortfolio(portRes.data)
      })
      .finally(() => setLoading(false))
  }, [studentId])

  if (loading) return <PageLoading />
  if (!profile && !portfolio) return <p className="p-8 text-[var(--color-text-muted)]">{t('common.noResults')}</p>

  const tabs: { id: Tab; label: string }[] = [
    { id: 'about', label: 'О себе' },
    { id: 'experience', label: 'Опыт' },
    { id: 'freelance', label: t('portfolio.freelance') },
    { id: 'hackathons', label: t('nav.hackathons') },
    { id: 'skills', label: 'Навыки' },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="rounded-[var(--radius-md)] bg-gradient-to-r from-[var(--color-primary-light)] to-white p-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <Avatar name={profile?.full_name} size="xl" />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold text-[var(--color-heading)]">{profile?.full_name ?? t('portfolio.title')}</h1>
            <p className="text-[var(--color-text-muted)]">{profile?.education} · {profile?.location}</p>
            <Badge variant="success" className="mt-2">Открыт к стажировке</Badge>
          </div>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto border-b pb-2">
        {tabs.map(({ id, label }) => (
          <Chip key={id} active={tab === id} onClick={() => setTab(id)}>{label}</Chip>
        ))}
      </div>
      {tab === 'about' && profile?.bio && <p className="text-[var(--color-text)]">{profile.bio}</p>}
      {tab === 'experience' && portfolio?.internships && (
        <Card><CardHeader><CardTitle>{t('portfolio.internships')}</CardTitle></CardHeader>
          <ul className="space-y-2 text-sm">{portfolio.internships.map((item) => <li key={item.application_id}>{item.status}</li>)}</ul>
        </Card>
      )}
      {tab === 'freelance' && portfolio?.freelance && (
        <div className="grid gap-4 sm:grid-cols-2">{portfolio.freelance.map((item) => (
          <Card key={item.task_id}><CardTitle>{item.category}</CardTitle><p>{item.budget_kzt.toLocaleString()} ₸</p></Card>
        ))}</div>
      )}
      {tab === 'hackathons' && portfolio?.achievements && (
        <ul className="space-y-2">{portfolio.achievements.map((h) => <li key={h.hackathon_id}>{h.hackathon_id}</li>)}</ul>
      )}
      {tab === 'skills' && profile?.skills && (
        <div className="flex flex-wrap gap-2">{profile.skills.split(',').map((s) => <Badge key={s}>{s.trim()}</Badge>)}</div>
      )}
    </div>
  )
}
