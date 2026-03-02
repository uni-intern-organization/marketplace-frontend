import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { profileApi, filesApi } from '../../api'
import type { RecruiterProfileResponse } from '../../types'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function CompanyProfile() {
  const { profile, refreshMe } = useAuth()
  const [saving, setSaving] = useState(false)
  const [companyName, setCompanyName] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const p = profile as RecruiterProfileResponse | undefined

  useEffect(() => {
    if (p) {
      setCompanyName(p.company_name ?? '')
      setFullName(p.full_name ?? '')
      setPhone(p.phone ?? '')
      setLogoUrl(p.logo_url ?? null)
    }
  }, [p])

  const handleSave = async () => {
    setSaving(true)
    try {
      await profileApi.updateRecruiter({
        company_name: companyName || undefined,
        full_name: fullName || undefined,
        phone: phone || undefined,
      })
      await refreshMe()
      toast.success('Профиль сохранён')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка сохранения')
    } finally {
      setSaving(false)
    }
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
    if (!allowed.includes(file.type)) {
      toast.error('Только PNG, JPG, WEBP')
      return
    }
    try {
      await filesApi.uploadLogo(file)
      await refreshMe()
      setLogoUrl((profile as RecruiterProfileResponse)?.logo_url ?? null)
      toast.success('Логотип загружен')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка загрузки')
    }
    e.target.value = ''
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Профиль компании</h1>
      <Card className="mt-6 max-w-2xl">
        <CardHeader>
          <CardTitle>Данные компании</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          <Input label="Название компании" value={companyName} onChange={e => setCompanyName(e.target.value)} />
          <Input label="Контактное лицо (ФИО)" value={fullName} onChange={e => setFullName(e.target.value)} />
          <Input label="Телефон" value={phone} onChange={e => setPhone(e.target.value)} />
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700">Логотип (PNG, JPG, WEBP)</label>
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.webp"
            className="mt-1 hidden"
            onChange={handleLogoUpload}
          />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="mt-1">
            Загрузить логотип
          </Button>
          {logoUrl && (
            <Button
              variant="ghost"
              size="sm"
              className="ml-2"
              onClick={async () => {
                try {
                  const { data } = await filesApi.getFileUrl(logoUrl)
                  if (data.url) window.open(data.url, '_blank')
                } catch {}
              }}
            >
              Открыть
            </Button>
          )}
        </div>
        <div className="mt-6">
          <Button onClick={handleSave} loading={saving}>
            Сохранить
          </Button>
        </div>
      </Card>
    </div>
  )
}
