import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { aiApi, profileApi } from '../../api'
import type { UnifiedRecommendations } from '../../api/vacancies'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { StudentProfileResponse } from '../../types/profile'
import type { ProfileCompletion } from '../../types'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { JobCard } from '../../components/cards/JobCard'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

const AI_ENABLED = import.meta.env.VITE_AI_ENABLED !== 'false'

type AiTab = 'chat' | 'cover' | 'resume' | 'interview' | 'recommendations'

export function AiAssistant() {
  const { t } = useLocale()
  const { profile } = useAuth()
  const [tab, setTab] = useState<AiTab>('chat')
  const [loading, setLoading] = useState(false)
  const [completion, setCompletion] = useState<ProfileCompletion | null>(null)
  const [message, setMessage] = useState('')
  const [vacancy, setVacancy] = useState('')
  const [company, setCompany] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [result, setResult] = useState('')
  const [recommendations, setRecommendations] = useState<UnifiedRecommendations | null>(null)
  const [recsLoading, setRecsLoading] = useState(false)

  useEffect(() => {
    profileApi.getProfileCompletion().then(({ data }) => setCompletion(data)).catch(() => {})
    if (profile && 'skills' in profile) {
      const p = profile as StudentProfileResponse
      const parts = [p.bio, p.skills, p.education].filter(Boolean) as string[]
      if (parts.length) setResumeText(parts.join('\n\n'))
    }
  }, [profile])

  const run = async () => {
    if (!AI_ENABLED) {
      toast.error(t('ai.disabled'))
      return
    }
    setLoading(true)
    setResult('')
    try {
      let text = ''
      switch (tab) {
        case 'chat': {
          const { data } = await aiApi.careerChat(message, resumeText)
          text = data.reply
          break
        }
        case 'cover': {
          const { data } = await aiApi.coverLetter(resumeText, vacancy)
          text = data.cover_letter
          break
        }
        case 'resume': {
          const { data } = await aiApi.analyzeResume(resumeText)
          text = data.analysis
          break
        }
        case 'interview': {
          const { data } = await aiApi.interviewPrep(vacancy, company)
          text = data.prep
          break
        }
        case 'recommendations': {
          setRecsLoading(true)
          const { data } = await aiApi.recommendations()
          setRecommendations(data)
          setRecsLoading(false)
          return
        }
      }
      setResult(text)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  const tabs: { id: AiTab; label: string }[] = [
    { id: 'chat', label: t('ai.tabChat') },
    { id: 'cover', label: t('ai.tabCover') },
    { id: 'resume', label: t('ai.tabResume') },
    { id: 'interview', label: t('ai.tabInterview') },
    { id: 'recommendations', label: t('ai.tabRecommendations') },
  ]

  return (
    <RoleLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('ai.title')}</h1>
          <p className="mt-1 text-slate-600">{t('ai.subtitle')}</p>
        </div>

        {completion && (
          <Card className="border-violet-100 bg-violet-50/40">
            <CardHeader>
              <CardTitle>{t('ai.profileCompletion')}: {completion.percent}%</CardTitle>
            </CardHeader>
            {completion.missing.length > 0 && (
              <p className="text-sm text-slate-600">{t('ai.missing')}: {completion.missing.join(', ')}</p>
            )}
          </Card>
        )}

        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label }) => (
            <Button
              key={id}
              variant={tab === id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => { setTab(id); setResult('') }}
            >
              {label}
            </Button>
          ))}
        </div>

        <Card>
          {tab !== 'recommendations' && (
          <>
          {(tab === 'chat' || tab === 'cover' || tab === 'resume') && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">{t('ai.context')}</label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}
          {tab === 'chat' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">{t('ai.message')}</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}
          {(tab === 'cover' || tab === 'interview') && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">{t('ai.vacancy')}</label>
              <textarea
                value={vacancy}
                onChange={(e) => setVacancy(e.target.value)}
                rows={3}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}
          {tab === 'interview' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">{t('ai.company')}</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}
          <Button onClick={run} loading={loading} disabled={!AI_ENABLED}>
            {t('ai.generate')}
          </Button>
          </>
          )}
          {tab === 'recommendations' && (
            <div className="space-y-4">
              <Button onClick={run} loading={recsLoading} disabled={!AI_ENABLED}>{t('ai.loadRecommendations')}</Button>
              {recommendations && (
                <div className="space-y-4">
                  {recommendations.vacancies.map((j) => <JobCard key={j.id} job={j} showMatch />)}
                  {recommendations.freelance_tasks.length > 0 && (
                    <p className="text-sm text-slate-600">{t('ai.freelanceMatches')}: {recommendations.freelance_tasks.length}</p>
                  )}
                  {recommendations.hackathons.length > 0 && (
                    <p className="text-sm text-slate-600">{t('ai.hackathonMatches')}: {recommendations.hackathons.length}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>{t('ai.result')}</CardTitle>
            </CardHeader>
            <pre className="whitespace-pre-wrap text-sm text-slate-700">{result}</pre>
          </Card>
        )}
      </div>
    </RoleLayout>
  )
}
