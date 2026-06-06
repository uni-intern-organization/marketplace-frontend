import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { adminApi } from '../../api/admin'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageLoading } from '../../components/ui/Loading'

export function AdminSettings() {
  const { t } = useLocale()
  const [name, setName] = useState('Steppy')
  const [email, setEmail] = useState('')
  const [commission, setCommission] = useState(10)
  const [autoPublish, setAutoPublish] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    adminApi
      .getSettings('platform')
      .then(({ data }) => {
        const v = data.value
        if (typeof v.name === 'string') setName(v.name)
        if (typeof v.support_email === 'string') setEmail(v.support_email)
        if (typeof v.freelance_commission_percent === 'number') setCommission(v.freelance_commission_percent)
        if (typeof v.vacancy_auto_publish === 'boolean') setAutoPublish(v.vacancy_auto_publish)
      })
      .finally(() => setLoading(false))
  }, [])

  const save = async () => {
    setSaving(true)
    try {
      await adminApi.patchSettings({
        name,
        support_email: email,
        freelance_commission_percent: commission,
        vacancy_auto_publish: autoPublish,
      })
      toast.success(t('admin.settingsSaved'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <PageLoading />

  return (
    <RoleLayout role="admin">
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">{t('admin.settingsTitle')}</h1>
        <Card>
          <CardHeader><CardTitle>{t('admin.settingsPlatform')}</CardTitle></CardHeader>
          <div className="space-y-4">
            <Input label={t('admin.settingsName')} value={name} onChange={(e) => setName(e.target.value)} />
            <Input label={t('admin.settingsEmail')} value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input
              label={t('admin.settingsCommission')}
              type="number"
              value={String(commission)}
              onChange={(e) => setCommission(Number(e.target.value))}
            />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={autoPublish} onChange={(e) => setAutoPublish(e.target.checked)} />
              {t('admin.settingsAutoPublish')}
            </label>
            <Button onClick={save} loading={saving}>{t('common.save')}</Button>
          </div>
        </Card>
      </div>
    </RoleLayout>
  )
}
