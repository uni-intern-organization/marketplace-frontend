import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacancyReviewsApi, isInternshipNotVerifiedMessage } from '../../api'
import { NETWORK_ERROR_CODE } from '../../api/client'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import type { VacancyReview } from '../../types/community'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface VacancyReviewsSectionProps {
  vacancyId: string
}

export function VacancyReviewsSection({ vacancyId }: VacancyReviewsSectionProps) {
  const { t } = useLocale()
  const { isAuthenticated, userId, role } = useAuth()
  const [items, setItems] = useState<VacancyReview[]>([])
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [loadingList, setLoadingList] = useState(true)
  const [listError, setListError] = useState(false)

  const canSubmit = isAuthenticated && userId && role === 'student'

  const loadReviews = useCallback(async () => {
    setLoadingList(true)
    setListError(false)
    try {
      const list = await vacancyReviewsApi.listByVacancy(vacancyId)
      setItems(list)
    } catch {
      setItems([])
      setListError(true)
    } finally {
      setLoadingList(false)
    }
  }, [vacancyId])

  useEffect(() => {
    void loadReviews()
  }, [loadReviews])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit || !userId) {
      toast.error(t('jobs.internshipReviewLogin'))
      return
    }
    const trimmed = text.trim()
    if (trimmed.length < 10) {
      toast.error(t('jobs.internshipReviewTooShort'))
      return
    }
    setSubmitting(true)
    try {
      await vacancyReviewsApi.create(vacancyId, trimmed)
      setText('')
      toast.success(t('jobs.internshipReviewThanks'))
      await loadReviews()
    } catch (e) {
      const msg = e instanceof Error ? e.message : ''
      if (isInternshipNotVerifiedMessage(msg)) {
        toast.error(t('jobs.internshipReviewNotVerified'))
      } else if (msg === NETWORK_ERROR_CODE) {
        toast.error(t('common.networkError'))
      } else {
        toast.error(msg || t('jobs.internshipReviewError'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="mt-8 max-w-3xl">
      <h2 className="text-xl font-bold text-slate-800">{t('jobs.internshipReviewsTitle')}</h2>
      <p className="mt-2 text-sm text-slate-600">{t('jobs.internshipReviewsSubtitle')}</p>

      {loadingList ? (
        <p className="mt-6 text-center text-sm text-slate-500">{t('common.loading')}</p>
      ) : listError ? (
        <p className="mt-6 text-center text-sm text-amber-800">{t('jobs.internshipReviewsLoadError')}</p>
      ) : (
        <>
          <ul className="mt-6 space-y-4">
            {items.map((r) => (
              <li
                key={r.id}
                className="rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3"
              >
                <p className="text-sm font-medium text-slate-800">{r.authorName}</p>
                <p className="text-xs text-slate-500">
                  {t(`roles.${r.authorRole}`)} · {new Date(r.createdAt).toLocaleDateString()}
                </p>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{r.text}</p>
              </li>
            ))}
          </ul>

          {items.length === 0 && (
            <p className="mt-6 text-center text-sm text-slate-500">{t('jobs.internshipReviewsEmpty')}</p>
          )}
        </>
      )}

      <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-slate-800">{t('jobs.internshipReviewFormTitle')}</h3>
        {canSubmit ? (
          <form onSubmit={(e) => void handleSubmit(e)} className="mt-3 space-y-3">
            <p className="text-xs text-slate-600">{t('jobs.internshipReviewVerifiedHint')}</p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              maxLength={2000}
              placeholder={t('jobs.internshipReviewPlaceholder')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
            <Button type="submit" loading={submitting} disabled={submitting} size="sm">
              {t('jobs.internshipReviewSubmit')}
            </Button>
          </form>
        ) : isAuthenticated && role && role !== 'student' ? (
          <p className="mt-3 text-sm text-slate-600">{t('jobs.internshipReviewStudentOnly')}</p>
        ) : (
          <p className="mt-3 text-sm text-slate-600">
            {t('jobs.internshipReviewLogin')}{' '}
            <Link to="/login" className="font-medium text-indigo-600 hover:underline">
              {t('nav.login')}
            </Link>
          </p>
        )}
      </div>
    </Card>
  )
}
