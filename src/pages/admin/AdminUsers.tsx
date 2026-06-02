import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { adminApi } from '../../api'
import type { AdminUser } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function AdminUsers() {
  const { t } = useLocale()
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)

  const load = (q?: string) => {
    setLoading(true)
    adminApi
      .listUsers(q)
      .then(({ data }) => setUsers(data.users))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const patch = async (id: string, data: { role?: string; is_blocked?: boolean }) => {
    try {
      await adminApi.patchUser(id, data)
      toast.success(t('admin.userUpdated'))
      load(query || undefined)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  return (
    <RoleLayout role="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.usersTitle')}</h1>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            load(query || undefined)
          }}
        >
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('admin.searchUsers')} className="flex-1" />
          <Button type="submit">{t('common.search')}</Button>
        </form>
        {loading ? (
          <PageLoading />
        ) : (
          <ul className="space-y-3">
            {users.map((u) => (
              <li key={u.id}>
                <Card className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{u.email}</p>
                    <p className="text-sm text-slate-500">{u.role}{u.is_blocked ? ` · ${t('admin.blocked')}` : ''}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      className="rounded border px-2 py-1 text-sm"
                      value={u.role}
                      onChange={(e) => patch(u.id, { role: e.target.value })}
                    >
                      {['student', 'recruiter', 'moderator', 'admin'].map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => patch(u.id, { is_blocked: !u.is_blocked })}
                    >
                      {u.is_blocked ? t('admin.unblock') : t('admin.block')}
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RoleLayout>
  )
}
