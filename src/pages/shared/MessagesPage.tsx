import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import { messagingApi } from '../../api'
import type { Conversation, Message } from '../../types'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { RoleLayout } from '../../components/layout/RoleLayout'

export function MessagesPage() {
  const { t } = useLocale()
  const { userId, role } = useAuth()
  const [searchParams] = useSearchParams()
  const startUserId = searchParams.get('user')
  const startContext = searchParams.get('context')
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [draft, setDraft] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const deepLinkHandled = useRef(false)

  useEffect(() => {
    messagingApi
      .listConversations()
      .then(({ data }) => {
        setConversations(data.conversations)
        if (data.conversations.length > 0 && !startUserId) {
          setSelectedId(data.conversations[0].id)
        }
      })
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [startUserId, t])

  useEffect(() => {
    if (!startUserId || deepLinkHandled.current || !userId) return
    deepLinkHandled.current = true
    const existing = conversations.find(
      (c) => c.student_id === startUserId || c.recruiter_id === startUserId,
    )
    if (existing) {
      setSelectedId(existing.id)
      return
    }
    messagingApi
      .sendMessage({
        body: t('messages.deepLinkGreeting'),
        student_id: startUserId,
        context_type: startContext ?? 'general',
        context_title: t('messages.title'),
      })
      .then(({ data }) => {
        setSelectedId(data.conversation_id)
        messagingApi.listConversations().then(({ data: d }) => setConversations(d.conversations))
      })
      .catch(() => {})
  }, [startUserId, startContext, conversations, userId, t])

  useEffect(() => {
    if (!selectedId) return
    messagingApi
      .listMessages(selectedId)
      .then(({ data }) => setMessages(data.messages))
      .catch(() => setMessages([]))
  }, [selectedId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!selectedId || !draft.trim()) return
    setSending(true)
    try {
      await messagingApi.sendMessage({ conversation_id: selectedId, body: draft.trim() })
      setDraft('')
      const { data } = await messagingApi.listMessages(selectedId)
      setMessages(data.messages)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSending(false)
    }
  }

  const selected = conversations.find((c) => c.id === selectedId)

  const content = (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-800">{t('messages.title')}</h1>
      <div className="messages-layout grid gap-4 md:grid-cols-3">
        <Card className={`messages-list md:col-span-1 max-h-[70vh] overflow-y-auto p-0 ${selectedId ? 'mobile-hidden' : ''}`}>
          <ul>
            {conversations.length === 0 ? (
              <li className="p-4 text-sm text-slate-500">{t('messages.noConversations')}</li>
            ) : (
              conversations.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full border-b px-4 py-3 text-left text-sm hover:bg-slate-50 ${
                      selectedId === c.id ? 'bg-indigo-50' : ''
                    }`}
                  >
                    <p className="font-medium">{c.context_title || t('messages.conversation')}</p>
                    <p className="text-xs text-slate-500">{c.context_type}</p>
                  </button>
                </li>
              ))
            )}
          </ul>
        </Card>
        <Card className={`messages-thread md:col-span-2 flex max-h-[70vh] flex-col ${!selectedId ? 'mobile-hidden' : ''}`}>
          {selected ? (
            <>
              <div className="messages-thread-header">
                <button type="button" onClick={() => setSelectedId(null)} aria-label="Назад к диалогам"><ArrowLeft size={17} /></button>
                <div><strong>{selected.context_title || t('messages.conversation')}</strong><span>{selected.context_type}</span></div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                      m.sender_id === userId ? 'ml-auto bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {m.body}
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <div className="flex gap-2 border-t p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder={t('messages.placeholder')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      send()
                    }
                  }}
                />
                <Button onClick={send} loading={sending} disabled={!draft.trim()} aria-label={t('messages.send')}><Send size={16} /><span className="hidden sm:inline">{t('messages.send')}</span></Button>
              </div>
            </>
          ) : (
            <p className="p-4 text-sm text-slate-500">{t('messages.selectConversation')}</p>
          )}
        </Card>
      </div>
    </div>
  )

  if (role === 'student' || role === 'recruiter') {
    return <RoleLayout role={role}>{loading ? <PageLoading /> : content}</RoleLayout>
  }

  return loading ? <PageLoading /> : content
}
