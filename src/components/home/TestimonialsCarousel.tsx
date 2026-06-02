import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLocale } from '../../contexts/LocaleContext'

export function TestimonialsCarousel() {
  const { t } = useLocale()
  const items = [
    { name: t('home.testimonial1Name'), text: t('home.testimonial1Text'), role: t('home.testimonial1Role') || 'Студент' },
    { name: t('home.testimonial2Name'), text: t('home.testimonial2Text'), role: t('home.testimonial2Role') || 'HR' },
    { name: t('home.testimonial3Name'), text: t('home.testimonial3Text'), role: t('home.testimonial3Role') || 'Студент' },
  ]
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % items.length), 5000)
    return () => window.clearInterval(id)
  }, [items.length])

  const item = items[idx]
  return (
    <div className="relative rounded-[var(--radius-md)] bg-white p-8 shadow-sm">
      <p className="text-lg text-[var(--color-text)]">"{item.text}"</p>
      <p className="mt-4 font-semibold text-[var(--color-heading)]">{item.name}</p>
      <p className="text-sm text-[var(--color-text-muted)]">{item.role}</p>
      <div className="mt-6 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button key={i} type="button" aria-label={`Slide ${i + 1}`} className={`h-2 w-2 rounded-full ${i === idx ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'}`} onClick={() => setIdx(i)} />
        ))}
      </div>
      <button type="button" className="absolute left-2 top-1/2 -translate-y-1/2 p-2" onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)} aria-label="Previous"><ChevronLeft /></button>
      <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-2" onClick={() => setIdx((i) => (i + 1) % items.length)} aria-label="Next"><ChevronRight /></button>
    </div>
  )
}
