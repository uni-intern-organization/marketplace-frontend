import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { profileApi, filesApi } from '../../api'
import type { StudentProfileResponse } from '../../types'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function StudentProfile() {
  const { profile, refreshMe } = useAuth()
  const [saving, setSaving] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [skills, setSkills] = useState('')
  const [education, setEducation] = useState('')
  const [experienceYears, setExperienceYears] = useState(0)
  const [location, setLocation] = useState('')
  const [availability, setAvailability] = useState('')
  const [resumeUrl, setResumeUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const p = profile as StudentProfileResponse | undefined

  useEffect(() => {
    if (p) {
      setFullName(p.full_name ?? '')
      setPhone(p.phone ?? '')
      setBio(p.bio ?? '')
      setSkills(p.skills ?? '')
      setEducation(p.education ?? '')
      setExperienceYears(p.experience_years ?? 0)
      setLocation(p.location ?? '')
      setAvailability(p.availability ?? '')
      setResumeUrl(p.resume_url ?? null)
    }
  }, [p])

  const handleSave = async () => {
    setSaving(true)
    try {
      await profileApi.updateStudent({
        full_name: fullName || undefined,
        phone: phone || undefined,
        bio: bio || undefined,
        skills: skills || undefined,
        education: education || undefined,
        experience_years: experienceYears || undefined,
        location: location || undefined,
        availability: availability || undefined,
      })
      await refreshMe()
      toast.success('Профиль сохранён')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка сохранения')
    } finally {
      setSaving(false)
    }
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      toast.error('Только PDF')
      return
    }
    try {
      const { data } = await filesApi.uploadResume(file)
      const { data: urlData } = await filesApi.getFileUrl(data.object_key)
      setResumeUrl(data.object_key)
      await refreshMe()
      toast.success('Резюме загружено')
      if (urlData?.url) window.open(urlData.url, '_blank')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка загрузки')
    }
    e.target.value = ''
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Профиль студента</h1>
      <Card className="mt-6 max-w-2xl">
        <CardHeader>
          <CardTitle>Основные данные</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          <Input label="ФИО" value={fullName} onChange={e => setFullName(e.target.value)} />
          <Input label="Телефон" value={phone} onChange={e => setPhone(e.target.value)} />
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">О себе</label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <Input label="Навыки (через запятую)" value={skills} onChange={e => setSkills(e.target.value)} />
          <Input label="Образование" value={education} onChange={e => setEducation(e.target.value)} />
          <Input
            label="Опыт (лет)"
            type="number"
            min={0}
            value={experienceYears || ''}
            onChange={e => setExperienceYears(parseInt(e.target.value, 10) || 0)}
          />
          <Input label="Город" value={location} onChange={e => setLocation(e.target.value)} />
          <Input label="Формат (remote/hybrid/onsite)" value={availability} onChange={e => setAvailability(e.target.value)} />
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700">Резюме (PDF)</label>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="mt-1 hidden"
            onChange={handleResumeUpload}
          />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="mt-1">
            {resumeUrl ? 'Заменить резюме' : 'Загрузить резюме'}
          </Button>
          {resumeUrl && (
            <Button
              variant="ghost"
              size="sm"
              className="ml-2"
              onClick={async () => {
                try {
                  const { data } = await filesApi.getFileUrl(resumeUrl)
                  if (data.url) window.open(data.url, '_blank')
                } catch {}
              }}
            >
              Скачать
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
