import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { postCareerRag, type CareerRagResponse, vacanciesApi } from '../../api'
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

export function ResumeCareerAiPage() {
  const { t } = useLocale()
  const { profile, role, isAuthenticated } = useAuth()
  const [resumeText, setResumeText] = useState('')
  const [pdfFileName, setPdfFileName] = useState<string | null>(null)
  const [parsingPdf, setParsingPdf] = useState(false)
  const [loading, setLoading] = useState(false)
  const [ragLoading, setRagLoading] = useState(false)
  const [ragResult, setRagResult] = useState<CareerRagResponse | null>(null)
  const [vacancyResult, setVacancyResult] = useState<VacancyResultState>({ status: 'idle' })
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
    setRagResult(null)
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
    try {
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
      toast.error(t('careerAi.vacanciesFetchError'))
    } finally {
      setLoading(false)
    }
  }

  const runRag = async () => {
    if (resumeText.trim().length < MIN_RESUME_CHARS) {
      toast.error(t('careerAi.tooShort'))
      return
    }
    setRagLoading(true)
    setRagResult(null)
    try {
      const data = await postCareerRag(resumeText.trim())
      setRagResult(data)
      if (data.error) {
        const detail = data.error.trim()
        toast.error(detail.length > 0 ? detail : t('careerAi.ragError'))
      }
    } catch {
      toast.error(t('careerAi.ragError'))
    } finally {
      setRagLoading(false)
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
          <Button type="button" onClick={analyze} loading={loading} disabled={parsingPdf || ragLoading}>
            {loading ? t('careerAi.analyzing') : t('careerAi.analyze')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={runRag}
            loading={ragLoading}
            disabled={parsingPdf || loading}
          >
            {ragLoading ? t('careerAi.ragAnalyzing') : t('careerAi.ragButton')}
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

      {vacancyResult.status === 'done' && vacancyResult.matches.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-slate-800">{t('careerAi.resultsTitle')}</h2>
          <p className="mt-1 text-xs text-slate-500">{t('careerAi.resultsFromDbOnly')}</p>
          <p className="mt-2 text-sm text-slate-600">{t('careerAi.localMatchSectionHint')}</p>
          <ul className="mt-4 space-y-4">
            {vacancyResult.matches.map(({ vacancy, matchedTerms, score100, missingSkills, learnNext }) => (
              <li key={vacancy.id} className="space-y-2">
                <JobCard job={vacancy} matchedFields={matchedTerms} />
                <div className="rounded-lg border border-slate-100 bg-slate-50/90 px-3 py-2 text-xs leading-relaxed text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-800">{t('careerAi.score100Label')}:</span> {score100}
                  </p>
                  {missingSkills.length > 0 && (
                    <p className="mt-1">
                      <span className="font-semibold text-slate-800">{t('careerAi.missingSkillsLabel')}:</span>{' '}
                      {missingSkills.join(', ')}
                    </p>
                  )}
                  {learnNext.length > 0 && (
                    <p className="mt-1">
                      <span className="font-semibold text-slate-800">{t('careerAi.learnNextLabel')}:</span>{' '}
                      {learnNext.join(', ')}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ragResult && (
        <Card className="border-indigo-100 bg-indigo-50/30">
          <h2 className="text-lg font-semibold text-slate-800">{t('careerAi.ragTitle')}</h2>
          {ragResult.error ? (
            <p className="mt-2 text-sm text-red-700">{ragResult.error}</p>
          ) : (
            <>
              <p className="mt-1 text-sm font-medium text-slate-700">{t('careerAi.ragNarrative')}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">{ragResult.narrative}</p>
              {ragResult.vacancy_cards && ragResult.vacancy_cards.length > 0 ? (
                <div className="mt-5 space-y-3">
                  <p className="text-sm font-semibold text-slate-800">{t('careerAi.vacancyCardsTitle')}</p>
                  <ul className="space-y-3">
                    {ragResult.vacancy_cards.map((row) => (
                      <li
                        key={row.vacancy_id}
                        className="flex flex-col gap-3 rounded-xl border border-indigo-100 bg-white/90 px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="font-medium text-slate-900">{row.title}</p>
                          <p className="text-sm text-slate-600">{row.company_name}</p>
                          {row.fit_summary ? (
                            <p className="text-xs leading-relaxed text-slate-700">{row.fit_summary}</p>
                          ) : (
                            <p className="text-xs text-slate-500">
                              {[row.location, row.employment_type].filter(Boolean).join(' · ')} ·{' '}
                              {t('careerAi.matchPercentLabel')}: {row.match_score_100 ?? row.match_percent}%
                            </p>
                          )}
                          {(row.matched_skills?.length ||
                            row.missing_skills?.length ||
                            row.learn_next?.length) && (
                            <div className="mt-2 space-y-1 text-xs text-slate-700">
                              {!!row.matched_skills?.length && (
                                <p>
                                  <span className="font-semibold">{t('careerAi.matchedKeywords')}:</span>{' '}
                                  {row.matched_skills.join(', ')}
                                </p>
                              )}
                              {!!row.missing_skills?.length && (
                                <p>
                                  <span className="font-semibold">{t('careerAi.missingSkillsLabel')}:</span>{' '}
                                  {row.missing_skills.join(', ')}
                                </p>
                              )}
                              {!!row.learn_next?.length && (
                                <p>
                                  <span className="font-semibold">{t('careerAi.learnNextLabel')}:</span>{' '}
                                  {row.learn_next.join(', ')}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                        <Link
                          to={row.open_path}
                          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                          {t('careerAi.openVacancy')}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                ragResult.vacancy_ids.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-slate-700">{t('careerAi.ragLinks')}</p>
                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                      {ragResult.vacancy_ids.map((id) => (
                        <li key={id}>
                          <Link to={`${catalogHref}/${id}`} className="text-indigo-600 hover:underline">
                            {id}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </>
          )}
        </Card>
      )}

      <p className="rounded-lg border border-amber-100 bg-amber-50/80 p-4 text-sm text-amber-950/90">
        {t('careerAi.disclaimer')}
      </p>
    </div>
  )
}
