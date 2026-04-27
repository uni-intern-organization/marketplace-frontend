import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { postCareerChat, type ChatTurn } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export function CareerChatPage() {
  const { t } = useLocale()
  const [searchParams] = useSearchParams()
  const vacancyId = searchParams.get('vacancy')?.trim() || undefined

  const [messages, setMessages] = useState<ChatTurn[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: ChatTurn = { role: 'user', content: text }
    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    setInput('')
    setLoading(true)
    try {
      const data = await postCareerChat({
        messages: nextHistory,
        vacancy_id: vacancyId,
      })
      setMessages([
        ...nextHistory,
        {
          role: 'assistant',
          content: data.reply,
          vacancies: data.vacancies?.length ? data.vacancies : undefined,
        },
      ])
    } catch (e) {
      setMessages((prev) => prev.slice(0, -1))
      toast.error(e instanceof Error ? e.message : t('careerChat.error'))
    } finally {
      setLoading(false)
    }
  }, [input, loading, messages, vacancyId, t])

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{t('careerChat.title')}</h1>
        <p className="mt-2 text-slate-600">{t('careerChat.subtitle')}</p>
        {vacancyId && (
          <p className="mt-2 text-sm text-indigo-700">
            {t('careerChat.vacancyContext')}: <span className="font-mono text-xs">{vacancyId}</span>
          </p>
        )}
      </div>

      <Card className="min-h-[420px] flex flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto px-1 py-2">
          {messages.length === 0 && (
            <p className="text-sm text-slate-500">{t('careerChat.emptyHint')}</p>
          )}
          {messages.map((m, i) => (
            <div
              key={`${m.role}-${i}-${m.content.slice(0, 12)}`}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                  m.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
                {m.role === 'assistant' && m.vacancies && m.vacancies.length > 0 && (
                  <div className="mt-3 border-t border-slate-200 pt-3">
                    <p className="mb-2 text-xs font-semibold text-slate-600">{t('careerChat.suitableVacancies')}</p>
                    <ul className="space-y-3">
                      {m.vacancies.map((v) => (
                        <li
                          key={v.vacancy_id}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-3 shadow-sm"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0 flex-1 space-y-1">
                              <p className="font-medium leading-snug text-slate-900">{v.title}</p>
                              <p className="text-xs text-slate-600">{v.company_name}</p>
                              {v.fit_summary ? (
                                <p className="text-xs leading-relaxed text-slate-700">{v.fit_summary}</p>
                              ) : (
                                <p className="text-xs text-indigo-700">
                                  {(v.match_score_100 ?? v.match_percent) > 0
                                    ? `${t('careerChat.matchScore100Label')}: ${v.match_score_100 ?? v.match_percent}`
                                    : [v.location, v.employment_type].filter(Boolean).join(' · ') || '—'}
                                </p>
                              )}
                              {(v.matched_skills?.length ||
                                v.missing_skills?.length ||
                                v.learn_next?.length) && (
                                <div className="mt-2 space-y-1 text-xs text-slate-700">
                                  {!!v.matched_skills?.length && (
                                    <p>
                                      <span className="font-semibold">{t('careerAi.matchedKeywords')}:</span>{' '}
                                      {v.matched_skills.join(', ')}
                                    </p>
                                  )}
                                  {!!v.missing_skills?.length && (
                                    <p>
                                      <span className="font-semibold">{t('careerChat.missingSkillsLabel')}:</span>{' '}
                                      {v.missing_skills.join(', ')}
                                    </p>
                                  )}
                                  {!!v.learn_next?.length && (
                                    <p>
                                      <span className="font-semibold">{t('careerChat.learnNextLabel')}:</span>{' '}
                                      {v.learn_next.join(', ')}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                            <Link
                              to={v.open_path}
                              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 sm:self-center"
                            >
                              {t('careerChat.openVacancy')}
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('careerChat.placeholder')}
            rows={3}
            disabled={loading}
            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void send()
              }
            }}
          />
          <div className="flex justify-end">
            <Button type="button" onClick={() => void send()} loading={loading} disabled={!input.trim()}>
              {t('careerChat.send')}
            </Button>
          </div>
        </div>
      </Card>

      <p className="text-xs text-slate-500">{t('careerChat.disclaimer')}</p>
    </div>
  )
}
