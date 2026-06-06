import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'
import { useLocale } from '../../contexts/LocaleContext'
import { profileApi, filesApi } from '../../api'
import type { StudentProfileResponse } from '../../types'
import { Card, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { CITIES_KZ } from '../../utils/constants'
import { formatPhoneDisplay, formatPhoneInput, getPhoneForApi } from '../../utils/helpers'
import { openInNewTabAfter, PopupBlockedError } from '../../utils/openInNewTabAfter'
import { PortfolioSection } from '../../components/PortfolioSection'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { VISIBILITY_OPTIONS } from '../../utils/constants'
import type { ProfileVisibilitySettings } from '../../types/profile'
import { Avatar } from '../../components/ui/Avatar'

const REQUIRED_FIELDS_COUNT = 7

const cityOptions = [
  { value: '', label: 'Не указан' },
  ...CITIES_KZ.map(c => ({ value: c, label: c })),
]

type ProfileErrors = Partial<Record<'fullName' | 'phone' | 'bio' | 'skills' | 'education' | 'location' | 'availability', string>>

export function StudentProfile() {
  const { profile, refreshMe, userId } = useAuth()
  const { t } = useLocale()
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [skills, setSkills] = useState('')
  const [education, setEducation] = useState('')
  const [experienceYears, setExperienceYears] = useState(0)
  const [location, setLocation] = useState('')
  const [availability, setAvailability] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [telegramUrl, setTelegramUrl] = useState('')
  const [behanceUrl, setBehanceUrl] = useState('')
  const [university, setUniversity] = useState('')
  const [courseYear, setCourseYear] = useState(0)
  const [specialty, setSpecialty] = useState('')
  const [gpa, setGpa] = useState('')
  const [avatarKey, setAvatarKey] = useState<string | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [visibility, setVisibility] = useState<ProfileVisibilitySettings>({
    skills_visibility: 'public',
    education_visibility: 'public',
    experience_visibility: 'public',
    portfolio_visibility: 'public',
    hackathons_visibility: 'public',
    reviews_visibility: 'public',
  })
  const [resumeUrl, setResumeUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  /** Не перезатирать форму при каждом refreshMe (например после загрузки резюме) */
  const formHydratedForUserId = useRef<string | null>(null)

  const p = profile as StudentProfileResponse | undefined

  useEffect(() => {
    if (!userId) {
      formHydratedForUserId.current = null
      return
    }
    if (!p) return
    if (formHydratedForUserId.current === userId) return
    formHydratedForUserId.current = userId
    setFullName(p.full_name ?? '')
    setPhone(formatPhoneDisplay(p.phone ?? ''))
    setBio(p.bio ?? '')
    setSkills(p.skills ?? '')
    setEducation(p.education ?? '')
    setExperienceYears(p.experience_years ?? 0)
    setLocation(p.location ?? '')
    setAvailability(p.availability ?? '')
    setGithubUrl(p.github_url ?? '')
    setLinkedinUrl(p.linkedin_url ?? '')
    setTelegramUrl(p.telegram_url ?? '')
    setBehanceUrl(p.behance_url ?? '')
    setUniversity(p.university ?? '')
    setCourseYear(p.course_year ?? 0)
    setSpecialty(p.specialty ?? '')
    setGpa(p.gpa ? String(p.gpa) : '')
    setAvatarKey(p.avatar_url ?? null)
    setResumeUrl(p.resume_url ?? null)
  }, [userId, p])

  useEffect(() => {
    if (!avatarKey) return
    filesApi.getFileUrl(avatarKey).then(({ data }) => setAvatarPreview(data.url)).catch(() => {})
  }, [avatarKey])

  useEffect(() => {
    profileApi.getVisibility().then(({ data }) => setVisibility(data)).catch(() => {})
  }, [userId])

  const validate = (): ProfileErrors => {
    const next: ProfileErrors = {}
    if (!fullName.trim()) next.fullName = t('profile.requiredFullName')
    const phoneApi = getPhoneForApi(phone)
    if (!phoneApi || phoneApi.length < 12) next.phone = t('profile.requiredPhone')
    if (!bio.trim()) next.bio = t('profile.requiredAbout')
    if (!skills.trim()) next.skills = t('profile.requiredSkills')
    if (!education.trim()) next.education = t('profile.requiredEducation')
    if (!location.trim()) next.location = t('profile.requiredCity')
    if (!availability.trim()) next.availability = t('profile.requiredFormat')
    return next
  }

  const filledCount =
    (fullName.trim() ? 1 : 0) +
    (getPhoneForApi(phone).length >= 12 ? 1 : 0) +
    (bio.trim() ? 1 : 0) +
    (skills.trim() ? 1 : 0) +
    (education.trim() ? 1 : 0) +
    (location ? 1 : 0) +
    (availability.trim() ? 1 : 0)
  const completePercent = Math.round((filledCount / REQUIRED_FIELDS_COUNT) * 100)

  const handleSave = async () => {
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      toast.error(t('profile.saveError'))
      return
    }
    setErrors({})
    setSaving(true)
    try {
      await profileApi.updateStudent({
        full_name: fullName.trim(),
        phone: getPhoneForApi(phone) || undefined,
        bio: bio.trim(),
        skills: skills.trim(),
        education: education.trim(),
        experience_years: experienceYears,
        location: location || undefined,
        availability: availability.trim(),
        github_url: githubUrl.trim() || undefined,
        linkedin_url: linkedinUrl.trim() || undefined,
        telegram_url: telegramUrl.trim() || undefined,
        behance_url: behanceUrl.trim() || undefined,
        university: university.trim() || undefined,
        course_year: courseYear || undefined,
        specialty: specialty.trim() || undefined,
        gpa: gpa ? Number(gpa) : undefined,
      })
      await profileApi.updateVisibility(visibility)
      await refreshMe()
      toast.success(t('profile.saved'))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('profile.saveError'))
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const { data } = await filesApi.uploadAvatar(file)
      setAvatarKey(data.object_key)
      setAvatarPreview(URL.createObjectURL(file))
      toast.success('Фото профиля загружено')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка загрузки')
    }
    e.target.value = ''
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
      setResumeUrl(data.object_key)
      /* refreshMe() сбрасывал бы форму: useEffect синхронизировал бы поля только с сервера */
      toast.success('Резюме загружено')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ошибка загрузки')
    }
    e.target.value = ''
  }

  const handleDownloadResume = async () => {
    if (!resumeUrl) return
    try {
      await openInNewTabAfter(() => filesApi.getResumeUrl(resumeUrl))
    } catch (err) {
      if (err instanceof PopupBlockedError) {
        toast.error(t('common.popupBlocked'))
      } else {
        toast.error(err instanceof Error ? err.message : 'Ошибка при открытии резюме')
      }
    }
  }

  return (
    <RoleLayout role="student">
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">{t('profile.title')}</h1>
        <span className="text-sm font-medium text-slate-600">
          {t('profile.completeLabel')} {completePercent}%
        </span>
      </div>
      <Card className="mt-6 max-w-2xl">
        <CardHeader>
          <CardTitle>{t('profile.mainData')}</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar src={avatarPreview} name={fullName} size="lg" />
            <label className="cursor-pointer text-sm font-medium text-[var(--color-primary)]">
              Загрузить фото
              <input type="file" accept=".png,.jpg,.jpeg,.webp" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>
          <Input
            label={t('profile.fullName')}
            value={fullName}
            onChange={e => {
              setFullName(e.target.value)
              if (errors.fullName) setErrors(prev => ({ ...prev, fullName: undefined }))
            }}
            error={errors.fullName}
          />
          <Input
            label={t('profile.phone')}
            type="tel"
            autoComplete="tel"
            placeholder="+7 747 456 45 14"
            value={phone}
            onChange={e => {
              setPhone(formatPhoneInput(e.target.value))
              if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }))
            }}
            maxLength={18}
            error={errors.phone}
          />
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">{t('profile.about')}</label>
            <textarea
              value={bio}
              onChange={e => {
                setBio(e.target.value)
                if (errors.bio) setErrors(prev => ({ ...prev, bio: undefined }))
              }}
              rows={3}
              className={`w-full rounded-lg border px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 ${
                errors.bio ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
              }`}
            />
            {errors.bio && <p className="mt-1 text-sm text-red-600">{errors.bio}</p>}
          </div>
          <Input
            label={t('common.skills')}
            value={skills}
            onChange={e => {
              setSkills(e.target.value)
              if (errors.skills) setErrors(prev => ({ ...prev, skills: undefined }))
            }}
            error={errors.skills}
          />
          <Input
            label={t('profile.education')}
            value={education}
            onChange={e => {
              setEducation(e.target.value)
              if (errors.education) setErrors(prev => ({ ...prev, education: undefined }))
            }}
            error={errors.education}
          />
          <Input label="Специальность" value={specialty} onChange={(e) => setSpecialty(e.target.value)} />
          <Input label="Университет" value={university} onChange={(e) => setUniversity(e.target.value)} />
          <Select label="Курс обучения" value={String(courseYear || '')} onChange={(e) => setCourseYear(Number(e.target.value))} options={[{ value: '', label: 'Не указан' }, ...[1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: `${value} курс` }))]} />
          <Input label="Средняя оценка (GPA)" type="number" min="0" max="4" step="0.01" value={gpa} onChange={(e) => setGpa(e.target.value)} />
          <Select
            label={t('profile.experience')}
            options={[
              { value: '0', label: t('common.noExperienceRequired') },
              ...Array.from({ length: 11 }, (_, i) => i + 1).map((n) => ({
                value: String(n),
                label: `${n} ${t('candidates.years')}`,
              })),
            ]}
            value={String(experienceYears)}
            onChange={(e) => setExperienceYears(parseInt(e.target.value, 10) || 0)}
          />
          <Select
            label={t('common.city')}
            options={cityOptions}
            value={location}
            onChange={e => {
              setLocation(e.target.value)
              if (errors.location) setErrors(prev => ({ ...prev, location: undefined }))
            }}
            error={errors.location}
          />
          <Input
            label={t('profile.availability')}
            value={availability}
            onChange={e => {
              setAvailability(e.target.value)
              if (errors.availability) setErrors(prev => ({ ...prev, availability: undefined }))
            }}
            error={errors.availability}
          />
          <Input label={t('profile.github')} value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
          <Input label={t('profile.linkedin')} value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} />
          <Input label={t('profile.telegram')} value={telegramUrl} onChange={(e) => setTelegramUrl(e.target.value)} />
          <Input label="Behance" value={behanceUrl} onChange={(e) => setBehanceUrl(e.target.value)} />
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700">
            {t('profile.resume')} <span className="font-normal text-slate-500">— {t('profile.resumeOptional')}</span>
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="mt-1 hidden"
            onChange={handleResumeUpload}
          />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="mt-1">
            {resumeUrl ? t('profile.replaceResume') : t('profile.uploadResume')}
          </Button>
          {resumeUrl && (
            <Button
              variant="ghost"
              size="sm"
              className="ml-2"
              onClick={handleDownloadResume}
            >
              {t('profile.download')}
            </Button>
          )}
        </div>
        <div className="mt-6">
          <Button onClick={handleSave} loading={saving}>
            {t('common.save')}
          </Button>
        </div>
      </Card>
      <Card className="mt-6 max-w-2xl">
        <CardHeader><CardTitle>{t('profile.visibilityTitle')}</CardTitle></CardHeader>
        <div className="space-y-3 text-sm">
          {(Object.keys(visibility) as (keyof ProfileVisibilitySettings)[]).map((key) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <span>{t(`profile.visibility.${key.replace('_visibility', '')}`)}</span>
              <select
                className="rounded border px-2 py-1"
                value={visibility[key]}
                onChange={(e) => setVisibility((v) => ({ ...v, [key]: e.target.value }))}
              >
                {VISIBILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{t(`profile.visibilityOption.${opt}`)}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </Card>
      {userId && <PortfolioSection studentId={userId} />}
    </div>
    </RoleLayout>
  )
}
