import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import dayjs from 'dayjs'
import { Checkbox, DatePicker, Input, Modal, Select, Tag } from 'antd'
import { adminApi, type EnforceUserRequest, type LoginAttempt, type RelatedUser } from '../../api/admin'
import type { AdminUser } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'

const { TextArea } = Input
const { RangePicker } = DatePicker

const DEFAULT_WARNING =
  'Ваше поведение нарушает правила платформы (создание дополнительных аккаунтов для обхода лимитов). При повторном нарушении основной аккаунт будет заблокирован.'

export function AdminUsers() {
  const { t } = useLocale()
  const [searchParams] = useSearchParams()
  const staffTaskId = searchParams.get('staff_task_id') ?? undefined

  const [query, setQuery] = useState('')
  const [ipQuery, setIpQuery] = useState('')
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loginAttempts, setLoginAttempts] = useState<LoginAttempt[]>([])
  const [loading, setLoading] = useState(true)

  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)
  const [related, setRelated] = useState<RelatedUser[]>([])
  const [activeVacancies, setActiveVacancies] = useState(0)

  const [enforceOpen, setEnforceOpen] = useState(false)
  const [blockIds, setBlockIds] = useState<string[]>([])
  const [archiveIds, setArchiveIds] = useState<string[]>([])
  const [warningMessage, setWarningMessage] = useState(DEFAULT_WARNING)
  const [primaryId, setPrimaryId] = useState('')

  const [grantOpen, setGrantOpen] = useState(false)
  const [grantUser, setGrantUser] = useState<AdminUser | null>(null)
  const [grantPlan, setGrantPlan] = useState('corporate')
  const [grantReason, setGrantReason] = useState('')
  const [grantPeriod, setGrantPeriod] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs(),
    dayjs().add(1, 'year'),
  ])

  const load = useCallback((q?: string) => {
    setLoading(true)
    adminApi
      .listUsers(q)
      .then(({ data }) => setUsers(data.users))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [t])

  useEffect(() => {
    load()
  }, [load])

  const searchIp = async () => {
    if (!ipQuery.trim()) return
    try {
      const { data } = await adminApi.getLoginAttempts({ ip: ipQuery.trim() })
      setLoginAttempts(data.attempts)
    } catch {
      toast.error(t('common.noResults'))
    }
  }

  const openUserDetails = async (user: AdminUser) => {
    setSelectedUser(user)
    try {
      const { data } = await adminApi.getRelatedUsers(user.id)
      setRelated(data.related ?? [])
      setActiveVacancies(data.active_vacancies ?? 0)
    } catch {
      setRelated([])
      setActiveVacancies(0)
    }
  }

  const openEnforce = (user: AdminUser) => {
    setPrimaryId(user.id)
    const secondary = related.filter((r) => r.id !== user.id).map((r) => r.id)
    setBlockIds(secondary)
    setArchiveIds(
      user.role === 'recruiter'
        ? [...new Set([...secondary.filter((id) => related.find((r) => r.id === id)?.role === 'recruiter'), user.id])]
        : secondary,
    )
    setWarningMessage(DEFAULT_WARNING)
    setEnforceOpen(true)
  }

  const submitEnforce = async () => {
    if (!primaryId) return
    const payload: EnforceUserRequest = {
      primary_user_id: primaryId,
      block_user_ids: blockIds,
      archive_vacancy_recruiter_ids: archiveIds,
      warning_user_id: primaryId,
      warning_message: warningMessage,
      reason: 'duplicate_accounts_free_tier_abuse',
      staff_task_id: staffTaskId,
    }
    try {
      await adminApi.enforceUser(payload)
      toast.success(t('admin.userUpdated'))
      setEnforceOpen(false)
      load(query || undefined)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const openGrant = (user: AdminUser) => {
    setGrantUser(user)
    setGrantPlan('corporate')
    setGrantReason('')
    setGrantPeriod([dayjs(), dayjs().add(1, 'year')])
    setGrantOpen(true)
  }

  const submitGrant = async () => {
    if (!grantUser || !grantPeriod) return
    if (!grantReason.trim()) {
      toast.error('Укажите причину (например, номер банковского перевода)')
      return
    }
    try {
      await adminApi.grantSubscription(grantUser.id, {
        plan: grantPlan,
        starts_at: grantPeriod[0].toISOString(),
        ends_at: grantPeriod[1].toISOString(),
        reason: grantReason,
        payment_method: 'bank_transfer',
      })
      toast.success(t('admin.grantSubscription'))
      setGrantOpen(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const patch = async (id: string, data: { role?: string; is_blocked?: boolean }) => {
    try {
      await adminApi.patchUser(id, data)
      toast.success(t('admin.userUpdated'))
      load(query || undefined)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.usersTitle')}</h1>

        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            load(query || undefined)
          }}
        >
          <input
            className="flex-1 min-w-[200px] rounded border px-3 py-2 text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('admin.searchUsers')}
          />
          <Button type="submit">{t('common.search')}</Button>
        </form>

        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            searchIp()
          }}
        >
          <input
            className="flex-1 min-w-[200px] rounded border px-3 py-2 text-sm"
            value={ipQuery}
            onChange={(e) => setIpQuery(e.target.value)}
            placeholder="Поиск по IP-адресу"
          />
          <Button type="submit">IP</Button>
        </form>

        {loginAttempts.length > 0 && (
          <Card>
            <p className="mb-2 font-medium">Попытки входа (IP)</p>
            <ul className="divide-y text-sm">
              {loginAttempts.map((a, i) => (
                <li key={i} className="flex flex-wrap justify-between gap-2 py-2">
                  <span>{a.email}</span>
                  <span className="text-slate-500">{a.ip_address}</span>
                  <Tag color={a.success ? 'green' : 'red'}>{a.success ? 'OK' : 'fail'}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <ul className="space-y-3">
          {users.map((u) => (
            <li key={u.id}>
              <Card className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{u.email}</p>
                  <p className="text-sm text-slate-500">
                    {u.role}
                    {u.is_blocked ? ` · ${t('admin.blocked')}` : ''}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => openUserDetails(u)}>
                    Детали
                  </Button>
                  {u.role === 'recruiter' && (
                    <Button size="sm" variant="outline" onClick={() => openGrant(u)}>
                      {t('admin.grantSubscription')}
                    </Button>
                  )}
                  <select
                    className="rounded border px-2 py-1 text-sm"
                    value={u.role}
                    onChange={(e) => patch(u.id, { role: e.target.value })}
                  >
                    {['student', 'recruiter', 'moderator', 'admin'].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <Button size="sm" variant="outline" onClick={() => patch(u.id, { is_blocked: !u.is_blocked })}>
                    {u.is_blocked ? t('admin.unblock') : t('admin.block')}
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        {selectedUser && (
          <Card>
            <p className="font-semibold">{selectedUser.email}</p>
            <p className="text-sm text-slate-600">Активных вакансий: {activeVacancies}</p>
            {related.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-medium">Связанные аккаунты</p>
                <ul className="mt-1 space-y-1 text-sm">
                  {related.map((r) => (
                    <li key={r.id}>
                      {r.email} — <Tag>{r.match_reason}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Button className="mt-3" size="sm" onClick={() => openEnforce(selectedUser)}>
              Принять меры
            </Button>
          </Card>
        )}
      </div>

      <Modal
        title="Принять меры"
        open={enforceOpen}
        onCancel={() => setEnforceOpen(false)}
        onOk={submitEnforce}
        okText="Применить"
        cancelText={t('common.cancel')}
        width={560}
      >
        <p className="mb-2 text-sm text-slate-600">Основной аккаунт: {primaryId}</p>
        <p className="mb-1 text-sm font-medium">Заблокировать аккаунты</p>
        {related.map((r) => (
          <div key={r.id}>
            <Checkbox
              checked={blockIds.includes(r.id)}
              onChange={(e) =>
                setBlockIds((prev) => (e.target.checked ? [...prev, r.id] : prev.filter((id) => id !== r.id)))
              }
            >
              {r.email}
            </Checkbox>
          </div>
        ))}
        <p className="mb-1 mt-3 text-sm font-medium">Снять вакансии с публикации</p>
        {[...new Set([primaryId, ...related.filter((r) => r.role === 'recruiter').map((r) => r.id)])].map((id) => {
          const label = id === primaryId ? selectedUser?.email : related.find((r) => r.id === id)?.email
          return (
            <div key={id}>
              <Checkbox
                checked={archiveIds.includes(id)}
                onChange={(e) =>
                  setArchiveIds((prev) => (e.target.checked ? [...prev, id] : prev.filter((x) => x !== id)))
                }
              >
                {label ?? id}
              </Checkbox>
            </div>
          )
        })}
        <p className="mb-1 mt-3 text-sm font-medium">Предупреждение основному аккаунту</p>
        <TextArea rows={4} value={warningMessage} onChange={(e) => setWarningMessage(e.target.value)} />
      </Modal>

      <Modal
        title={t('admin.grantSubscription')}
        open={grantOpen}
        onCancel={() => setGrantOpen(false)}
        onOk={submitGrant}
        okText="Активировать"
        cancelText={t('common.cancel')}
      >
        <p className="mb-3 text-sm">{grantUser?.email}</p>
        <Select
          className="mb-3 w-full"
          value={grantPlan}
          onChange={setGrantPlan}
          options={[
            { value: 'starter', label: 'Starter' },
            { value: 'business', label: 'Business' },
            { value: 'corporate', label: 'Corporate' },
          ]}
        />
        <RangePicker
          className="mb-3 w-full"
          value={grantPeriod}
          onChange={(v) => setGrantPeriod(v as [dayjs.Dayjs, dayjs.Dayjs] | null)}
        />
        <TextArea
          rows={2}
          placeholder="Причина (банковский перевод №...)"
          value={grantReason}
          onChange={(e) => setGrantReason(e.target.value)}
        />
      </Modal>
    </RoleLayout>
  )
}
