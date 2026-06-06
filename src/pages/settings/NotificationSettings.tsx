import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { notificationsApi } from '../../api'
import type { NotificationPreference } from '../../types'
import { useLocale } from '../../contexts/LocaleContext'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { PageLoading } from '../../components/ui/Loading'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { useAuth } from '../../contexts/AuthContext'

const NOTIFICATION_TYPES = [
  'application_status',
  'new_message',
  'vacancy_approved',
  'vacancy_rejected',
  'withdrawal_pending',
  'freelance_update',
]

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = window.atob(base64)
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)))
}

export function NotificationSettings() {
  const { t } = useLocale()
  const { role } = useAuth()
  const [loading, setLoading] = useState(true)
  const [prefs, setPrefs] = useState<NotificationPreference[]>([])
  const [pushStatus, setPushStatus] = useState<'default' | 'granted' | 'denied'>('default')
  const [pushLoading, setPushLoading] = useState(false)

  useEffect(() => {
    if ('Notification' in window) {
      setPushStatus(Notification.permission as typeof pushStatus)
    }
    notificationsApi
      .getPreferences()
      .then(({ data }) => setPrefs(Array.isArray(data.preferences) ? data.preferences : []))
      .catch(() => toast.error(t('common.noResults')))
      .finally(() => setLoading(false))
  }, [t])

  const getPref = (type: string): NotificationPreference => {
    const existing = Array.isArray(prefs) ? prefs.find((p) => p.notification_type === type) : undefined
    return existing ?? {
      notification_type: type,
      channel_in_app: true,
      channel_email: true,
      channel_push: false,
    }
  }

  const update = async (type: string, field: keyof NotificationPreference, value: boolean) => {
    const current = getPref(type)
    const next = { ...current, [field]: value }
    try {
      await notificationsApi.updatePreference(next)
      setPrefs((prev) => {
        const filtered = (Array.isArray(prev) ? prev : []).filter((p) => p.notification_type !== type)
        return [...filtered, next]
      })
      toast.success(t('notifications.saved'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    }
  }

  const enablePush = async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      toast.error(t('notifications.pushUnsupported'))
      return
    }
    setPushLoading(true)
    try {
      const permission = await Notification.requestPermission()
      setPushStatus(permission as typeof pushStatus)
      if (permission !== 'granted') {
        toast.error(t('notifications.pushDenied'))
        return
      }
      const reg = await navigator.serviceWorker.ready.catch(() => null)
      const sub = await reg?.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          import.meta.env.VITE_VAPID_PUBLIC_KEY ?? 'BEl62iUYgUivxIkv69yViEuiBIa-Ib37-S0YbZ4nY2VhY2V0X2RlbW8=',
        ),
      })
      if (sub) {
        const json = sub.toJSON()
        await notificationsApi.pushSubscribe({
          endpoint: json.endpoint!,
          keys: { p256dh: json.keys!.p256dh!, auth: json.keys!.auth! },
        })
        toast.success(t('notifications.pushEnabled'))
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setPushLoading(false)
    }
  }

  const content = (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">{t('notifications.settingsTitle')}</h1>

      <Card>
        <CardHeader><CardTitle>{t('notifications.push')}</CardTitle></CardHeader>
        <p className="text-sm text-slate-600">{t('notifications.pushHint')}</p>
        <Button className="mt-3" variant="outline" loading={pushLoading} disabled={pushStatus === 'granted'} onClick={enablePush}>
          {pushStatus === 'granted' ? t('notifications.pushEnabled') : t('notifications.pushEnable')}
        </Button>
      </Card>

      <Card>
        <CardHeader><CardTitle>{t('notifications.channels')}</CardTitle></CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="py-2 pr-4">{t('notifications.type')}</th>
                <th className="py-2 px-2">{t('notifications.inApp')}</th>
                <th className="py-2 px-2">{t('notifications.email')}</th>
                <th className="py-2 px-2">{t('notifications.push')}</th>
              </tr>
            </thead>
            <tbody>
              {NOTIFICATION_TYPES.map((type) => {
                const p = getPref(type)
                return (
                  <tr key={type} className="border-b">
                    <td className="py-3 pr-4">{t(`notifications.types.${type}`)}</td>
                    {(['channel_in_app', 'channel_email', 'channel_push'] as const).map((field) => (
                      <td key={field} className="py-3 px-2 text-center">
                        <input
                          type="checkbox"
                          checked={p[field]}
                          onChange={(e) => update(type, field, e.target.checked)}
                        />
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )

  if (role === 'student' || role === 'recruiter') {
    return <RoleLayout role={role}>{loading ? <PageLoading /> : content}</RoleLayout>
  }

  return loading ? <PageLoading /> : content
}
