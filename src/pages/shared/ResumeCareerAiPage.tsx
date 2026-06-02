import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi, matchingApi } from '../../api'
import type { UnifiedRecommendations } from '../../api/vacancies'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { StudentProfileResponse } from '../../types/profile'
import { rankVacanciesByResume, type VacancyResumeMatch } from '../../services/matchResumeToVacancies'
import { extractTextFromPdfFile, PdfExtractError } from '../../utils/extractPdfText'
import { JobCard } from '../../components/cards/JobCard'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

const MIN_RESUME_CHARS = 15

type VacancyResultState =
  | { status: 'idle' }
  | { status: 'done'; fetchError: boolean; totalFromApi: number; matches: VacancyResumeMatch[] }

type UnifiedState =
  | { status: 'idle' }
  | { status: 'done'; data: UnifiedRecommendations | null; fetchError: boolean }

export function ResumeCareerAiPage() {
  const { t } = useLocale()
  const { profile, role, isAuthenticated } = useAuth()
  const [resumeText, setResumeText] = useState('')
  const [pdfFileName, setPdfFileName] = useState<string | null>(null)
  const [parsingPdf, setParsingPdf] = useState(false)
  const [loading, setLoading] = useState(false)
  const [vacancyResult, setVacancyResult] = useState<VacancyResultState>({ status: 'idle' })
  const [unifiedResult, setUnifiedResult] = useState<UnifiedState>({ status: 'idle' })
  const [fileInputKey, setFileInputKey] = useState(0)
  const prefillDone = useRef(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (prefillDone.current) return
    if (!isAuthenticated || role !== 'student' || !profile) return
    const p = profile as StudentProfileResponse
    if (!('skills' in p)) return
    const parts = [p.bio, p.skills, p.education].filter(Boolean) as string[]
    if (parts.length === 0) return
    setResumeText(parts.join('\n\n'))
    setPdfFileName(null)
    prefillDone.current = true
  }, [isAuthenticated, role, profile])

  const resetResults = () => {
    setVacancyResult({ status: 'idle' })
    setUnifiedResult({ status: 'idle' })
  }

  const fillFromProfile = () => {
    if (!isAuthenticated || role !== 'student' || !profile || !('skills' in profile)) {
      toast.error(t('careerAi.needProfile'))
      return
    }
    const p = profile as StudentProfileResponse
    const parts = [p.bio, p.skills, p.education].filter(Boolean) as string[]
    if (parts.length === 0) {
      toast.error(t('careerAi.profileEmpty'))
      return
    }
    setResumeText(parts.join('\n\n'))
    setPdfFileName(null)
    setFileInputKey((k) => k + 1)
    resetResults()
    toast.success(t('careerAi.profileLoaded'))
  }

  const clearPdfAndText = () => {
    setResumeText('')
    setPdfFileName(null)
    setFileInputKey((k) => k + 1)
    resetResults()
  }

  const onPdfSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setParsingPdf(true)
    resetResults()
    try {
      const extracted = await extractTextFromPdfFile(file)
      if (extracted.length < MIN_RESUME_CHARS) {
        toast.error(t('careerAi.pdfNoText'))
        setPdfFileName(null)
        return
      }
      setResumeText(extracted)
      setPdfFileName(file.name)
      toast.success(t('careerAi.pdfLoaded'))
    } catch (err) {
      setPdfFileName(null)
      if (err instanceof PdfExtractError) {
        if (err.code === 'NOT_PDF') toast.error(t('careerAi.pdfNotPdf'))
        else if (err.code === 'TOO_LARGE') toast.error(t('careerAi.pdfTooLarge'))
        else toast.error(t('careerAi.pdfReadError'))
      } else {
        toast.error(t('careerAi.pdfReadError'))
      }
    } finally {
      setParsingPdf(false)
    }
  }

  const analyze = async () => {
    if (resumeText.trim().length < MIN_RESUME_CHARS) {
      toast.error(t('careerAi.tooShort'))
      return
    }
    setLoading(true)
    setVacancyResult({ status: 'idle' })
    setUnifiedResult({ status: 'idle' })
    try {
      if (isAuthenticated && role === 'student') {
        const { data } = await matchingApi.getRecommendations()
        setUnifiedResult({ status: 'done', data, fetchError: false })
      }
      const { data } = await vacanciesApi.list({ limit: 100 })
      const matches = rankVacanciesByResume(resumeText.trim(), data)
      setVacancyResult({
        status: 'done',
        fetchError: false,
        totalFromApi: data.length,
        matches,
      })
    } catch {
      setVacancyResult({
        status: 'done',
        fetchError: true,
        totalFromApi: 0,
        matches: [],
      })
      setUnifiedResult({ status: 'done', data: null, fetchError: true })
      toast.error(t('careerAi.vacanciesFetchError'))
    } finally {
      setLoading(false)
    }
  }

  const catalogHref = '/jobs'

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">{t('careerAi.title')}</h1>
        <p className="mt-2 text-slate-600">{t('careerAi.subtitle')}</p>
      </div>

      <Card>
        <label className="mb-2 block text-sm font-medium text-slate-700">{t('careerAi.label')}</label>
        <p className="mb-3 text-sm text-slate-500">{t('careerAi.pdfHint')}</p>

        <input
          key={fileInputKey}
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={onPdfSelected}
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            loading={parsingPdf}
            onClick={() => fileInputRef.current?.click()}
          >
            {parsingPdf ? t('careerAi.pdfParsing') : t('careerAi.pdfChoose')}
          </Button>
          {(pdfFileName || resumeText.length >= MIN_RESUME_CHARS) && (
            <Button type="button" variant="ghost" onClick={clearPdfAndText}>
              {t('careerAi.pdfClear')}
            </Button>
          )}
        </div>

        {pdfFileName && (
          <p className="mt-3 text-sm text-slate-700">
            <span className="font-medium">{t('careerAi.pdfSelected')}:</span> {pdfFileName}
          </p>
        )}

        {!pdfFileName && resumeText.length >= MIN_RESUME_CHARS && (
          <p className="mt-3 text-sm text-slate-600">{t('careerAi.textFromProfile')}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={analyze} loading={loading} disabled={parsingPdf}>
            {loading ? t('careerAi.analyzing') : t('careerAi.analyze')}
          </Button>
          {isAuthenticated && role === 'student' && (
            <Button type="button" variant="outline" onClick={fillFromProfile} disabled={parsingPdf}>
              {t('careerAi.loadFromProfile')}
            </Button>
          )}
        </div>

        {!isAuthenticated && (
          <p className="mt-4 text-sm text-slate-500">
            {t('careerAi.loginHint')}{' '}
            <Link to="/login" className="font-medium text-indigo-600 hover:underline">
              {t('nav.login')}
            </Link>
          </p>
        )}
      </Card>

      {vacancyResult.status === 'done' && !vacancyResult.fetchError && vacancyResult.totalFromApi === 0 && (
        <Card className="border-slate-200 bg-slate-50/50">
          <p className="text-sm text-slate-700">{t('careerAi.noVacanciesInCatalog')}</p>
          <Link to={catalogHref} className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:underline">
            {t('careerAi.browseVacancies')}
          </Link>
        </Card>
      )}

      {vacancyResult.status === 'done' &&
        !vacancyResult.fetchError &&
        vacancyResult.totalFromApi > 0 &&
        vacancyResult.matches.length === 0 && (
          <Card className="border-amber-100 bg-amber-50/40">
            <p className="text-sm text-slate-800">{t('careerAi.noMatchingVacancies')}</p>
            <p className="mt-2 text-sm text-slate-600">{t('careerAi.vacancyMatchHint')}</p>
            <Link to={catalogHref} className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:underline">
              {t('careerAi.browseVacancies')}
            </Link>
          </Card>
        )}

      {unifiedResult.status === 'done' && unifiedResult.data && (
        <section className="space-y-6">
          {unifiedResult.data.freelance_tasks?.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">{t('nav.freelance')}</h2>
              <ul className="mt-2 space-y-2">
                {unifiedResult.data.freelance_tasks.slice(0, 5).map((task) => (
                  <li key={task.id}>
                    <Link to={`/freelance/${task.id}`} className="text-indigo-600 hover:underline">
                      {task.title} ({task.match_score})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {unifiedResult.data.hackathons?.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">{t('nav.hackathons')}</h2>
              <ul className="mt-2 space-y-2">
                {unifiedResult.data.hackathons.slice(0, 5).map((h) => (
                  <li key={h.id}>
                    <Link to={`/hackathons/${h.id}`} className="text-violet-600 hover:underline">
                      {h.title} ({h.match_score})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {vacancyResult.status === 'done' && vacancyResult.matches.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-slate-800">{t('careerAi.resultsTitle')}</h2>
          <p className="mt-1 text-xs text-slate-500">{t('careerAi.resultsFromDbOnly')}</p>
          <ul className="mt-4 space-y-4">
            {vacancyResult.matches.map(({ vacancy, matchedTerms }) => (
              <li key={vacancy.id}>
                <JobCard job={vacancy} matchedFields={matchedTerms} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="rounded-lg border border-amber-100 bg-amber-50/80 p-4 text-sm text-amber-950/90">
        {t('careerAi.disclaimer')}
      </p>
    </div>
  )
}
