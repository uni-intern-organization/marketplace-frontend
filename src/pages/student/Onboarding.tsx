import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { profileApi, filesApi } from '../../api'
import { useLocale } from '../../contexts/LocaleContext'
import { RoleLayout } from '../../components/layout/RoleLayout'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

const STEPS = 5
const INTERESTS = ['internships', 'freelance', 'hackathons', 'all'] as const

export function StudentOnboarding() {
  const { t } = useLocale()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [specialty, setSpecialty] = useState('')
  const [university, setUniversity] = useState('')
  const [skills, setSkills] = useState('')
  const [interests, setInterests] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const toggleInterest = (v: string) => {
    setInterests((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))
  }

  const finish = async () => {
    setLoading(true)
    try {
      await profileApi.updateStudent({
        education: specialty,
        specialty,
        university,
        skills,
        bio: interests.length ? `Интересы: ${interests.join(', ')}` : undefined,
      })
      toast.success(t('onboarding.done') || 'Профиль обновлён')
      navigate('/student')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.noResults'))
    } finally {
      setLoading(false)
    }
  }

  const uploadResume = async (file: File) => {
    try {
      await filesApi.uploadResume(file)
      toast.success(t('onboarding.resumeUploaded') || 'Резюме загружено')
    } catch {
      toast.error(t('common.noResults'))
    }
  }

  return (
    <RoleLayout role="student">
      <div className="mx-auto max-w-lg">
        <div className="mb-6 h-1 overflow-hidden rounded-full bg-[var(--color-bg-muted)]">
          <div className="h-full bg-[var(--color-primary)] transition-all" style={{ width: `${(step / STEPS) * 100}%` }} />
        </div>
        <Card>
          {step === 1 && (
            <>
              <h1 className="text-xl font-bold">{t('onboarding.step1') || 'Специальность'}</h1>
              <Input className="mt-4" value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="Информационные системы" />
              <Input className="mt-3" value={university} onChange={(e) => setUniversity(e.target.value)} placeholder="Университет" />
            </>
          )}
          {step === 2 && (
            <>
              <h1 className="text-xl font-bold">{t('onboarding.step2') || 'Навыки'}</h1>
              <Input className="mt-4" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="React, Python, SQL" />
            </>
          )}
          {step === 3 && (
            <>
              <h1 className="text-xl font-bold">{t('onboarding.step3') || 'Фото профиля'}</h1>
              <input type="file" accept=".png,.jpg,.jpeg,.webp" className="mt-4" onChange={(e) => e.target.files?.[0] && filesApi.uploadAvatar(e.target.files[0]).then(() => toast.success('Фото загружено')).catch(() => toast.error(t('common.noResults')))} />
            </>
          )}
          {step === 4 && (
            <>
              <h1 className="text-xl font-bold">{t('onboarding.step4') || 'Резюме (необязательно)'}</h1>
              <input type="file" accept=".pdf,.doc,.docx" className="mt-4" onChange={(e) => e.target.files?.[0] && uploadResume(e.target.files[0])} />
            </>
          )}
          {step === 5 && (
            <>
              <h1 className="text-xl font-bold">{t('onboarding.step5') || 'Что вас интересует?'}</h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {INTERESTS.map((i) => (
                  <button key={i} type="button" onClick={() => toggleInterest(i)} className={`rounded-full px-4 py-2 text-sm ${interests.includes(i) ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]' : 'bg-[var(--color-bg-muted)]'}`}>
                    {i}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="mt-8 flex justify-between">
            <Button variant="ghost" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>{t('common.back') || 'Назад'}</Button>
            {step < STEPS ? (
              <Button onClick={() => setStep((s) => s + 1)}>{t('common.next') || 'Далее'}</Button>
            ) : (
              <Button loading={loading} onClick={finish}>{t('onboarding.finish') || 'Завершить'}</Button>
            )}
          </div>
        </Card>
      </div>
    </RoleLayout>
  )
}
