import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { profileApi, filesApi } from '../../api'
import type { RecruiterProfileResponse } from '../../types'
import type { RecruiterVerification } from '../../api/profile'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { formatPhoneDisplay, formatPhoneInput, getPhoneForApi } from '../../utils/helpers'

export function CompanyProfile() {
  const { profile, refreshMe } = useAuth()
  const [saving, setSaving] = useState(false)
  const [companyName, setCompanyName] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [bin, setBin] = useState('')
  const [verification, setVerification] = useState<RecruiterVerification | null>(null)
  const [verifyLoading, setVerifyLoading] = useState(false)
  /** Blob URL для превью (только через getLogoImageUrl) */
  const [logoDisplayUrl, setLogoDisplayUrl] = useState<string | null>(null)
  const [logoLoading, setLogoLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const logoBlobRef = useRef<string | null>(null)

  const p = profile as RecruiterProfileResponse | undefined

  useEffect(() => {
    if (p) {
      setCompanyName((prev) => (prev === '' ? (p.company_name ?? '') : prev))
      setFullName((prev) => (prev === '' ? (p.full_name ?? '') : prev))
      setPhone((prev) => (prev === '' ? formatPhoneDisplay(p.phone ?? '') : prev))
    }
  }, [p])

  useEffect(() => {
    profileApi.getVerification().then(({ data }) => {
      if ('bin' in data) setVerification(data as RecruiterVerification)
    }).catch(() => {})
  }, [])

  /** Автоматически подгружаем логотип из профиля (ключ в S3 / прокси API). */
  useEffect(() => {
    const keyOrUrl = p?.logo_url
    if (!keyOrUrl?.trim()) {
      setLogoLoading(false)
      setLogoDisplayUrl((prev) => {
        if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev)
        return null
      })
      return
    }

    let cancelled = false
    setLogoLoading(true)
    ;(async () => {
      try {
        const url = await filesApi.getLogoImageUrl(keyOrUrl)
        if (cancelled) {
          URL.revokeObjectURL(url)
          return
        }
        setLogoDisplayUrl((prev) => {
          if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev)
          return url
        })
      } catch {
        if (!cancelled) {
          setLogoDisplayUrl((prev) => {
            if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev)
            return null
          })
          toast.error('Не удалось показать логотип. Попробуйте загрузить снова.')
        }
      } finally {
        if (!cancelled) setLogoLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [p?.logo_url])

  useEffect(() => {
    logoBlobRef.current = logoDisplayUrl
  }, [logoDisplayUrl])

  useEffect(() => {
    return () => {
      const u = logoBlobRef.current
      if (u?.startsWith('blob:')) URL.revokeObjectURL(u)
    }
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await profileApi.updateRecruiter({
        company_name: companyName || undefined,
        full_name: fullName || undefined,
        phone: getPhoneForApi(phone) || undefined,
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
      const { data } = await filesApi.uploadLogo(file)
      await refreshMe()
      /* Сразу показать новый логотип, не дожидаясь повторного эффекта по profile */
      const preview = await filesApi.getLogoImageUrl(data.object_key)
      setLogoDisplayUrl((prev) => {
        if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev)
        return preview
      })
      toast.success('Логотип загружен')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка загрузки')
    }
    e.target.value = ''
  }

  const handleVerificationUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !bin.trim()) {
      toast.error('Укажите BIN')
      return
    }
    setVerifyLoading(true)
    try {
      const { data: upload } = await filesApi.uploadLogo(file)
      const { data } = await profileApi.submitVerification(bin.trim(), upload.object_key)
      setVerification(data)
      toast.success('Заявка на верификацию отправлена')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка')
    } finally {
      setVerifyLoading(false)
      e.target.value = ''
    }
  }

  const hasLogoInProfile = Boolean(p?.logo_url?.trim())

  return (
    <RoleLayout role="recruiter">
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Профиль компании</h1>
      <Card className="mt-6 max-w-2xl">
        <CardHeader>
          <CardTitle>Данные компании</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          <Input label="Название компании" value={companyName} onChange={e => setCompanyName(e.target.value)} />
          <Input label="Контактное лицо (ФИО)" value={fullName} onChange={e => setFullName(e.target.value)} />
          <Input
            label="Телефон"
            type="tel"
            autoComplete="tel"
            placeholder="+7 747 456 45 14"
            value={phone}
            onChange={e => setPhone(formatPhoneInput(e.target.value))}
            maxLength={18}
          />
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
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              Загрузить логотип
            </Button>
            {hasLogoInProfile && (
              <Button
                variant="ghost"
                size="sm"
                type="button"
                disabled={logoLoading}
                onClick={async () => {
                  if (!p?.logo_url) return
                  setLogoLoading(true)
                  try {
                    const url = await filesApi.getLogoImageUrl(p.logo_url)
                    setLogoDisplayUrl((prev) => {
                      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev)
                      return url
                    })
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : 'Не удалось обновить превью')
                  } finally {
                    setLogoLoading(false)
                  }
                }}
              >
                {logoLoading ? 'Загрузка…' : 'Обновить превью'}
              </Button>
            )}
          </div>

          <div className="mt-4 min-h-[120px] rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            {logoLoading && !logoDisplayUrl ? (
              <p className="text-sm text-slate-500">Загрузка логотипа…</p>
            ) : logoDisplayUrl ? (
              <>
                <p className="mb-3 text-sm font-medium text-slate-600">Текущий логотип</p>
                <img
                  src={logoDisplayUrl}
                  alt="Логотип компании"
                  className="max-h-48 max-w-full rounded-lg border border-white bg-white object-contain shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </>
            ) : (
              <p className="text-sm text-slate-500">
                {hasLogoInProfile
                  ? 'Логотип в профиле есть, но не удалось отобразить. Нажмите «Обновить превью» или загрузите файл заново.'
                  : 'Логотип ещё не загружен — нажмите «Загрузить логотип».'}
              </p>
            )}
          </div>
        </div>
        <div className="mt-6">
          <Button onClick={handleSave} loading={saving}>
            Сохранить
          </Button>
        </div>
      </Card>
      <Card className="mt-6 max-w-2xl">
        <CardHeader><CardTitle>Верификация компании</CardTitle></CardHeader>
        <div className="space-y-4">
          <Input label="BIN" value={bin} onChange={(e) => setBin(e.target.value)} />
          {verification && (
            <p className="text-sm text-slate-600">Статус: <strong>{verification.status}</strong></p>
          )}
          <input type="file" accept=".pdf,.png,.jpg" className="text-sm" onChange={handleVerificationUpload} disabled={verifyLoading} />
          <p className="text-xs text-slate-500">Загрузите документ регистрации (PDF или изображение)</p>
        </div>
      </Card>
    </div>
    </RoleLayout>
  )
}
