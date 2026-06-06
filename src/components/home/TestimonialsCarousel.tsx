import { useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'

const items = [
  { name: 'Аяулым Садыкова', role: 'Product designer · Kaspi Lab', text: 'На Steppy я нашла не просто стажировку. Мне дали настоящую продуктовую задачу, ментора и команду, в которой мой голос услышали с первого дня.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Данияр Исмаилов', role: 'Frontend developer · Aviata', text: 'Хакатон стал моим коротким путём в индустрию. Через две недели после финала я уже обсуждал оффер с командой, которой показал свой проект.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Алина Чен', role: 'Talent partner · Kolesa Group', text: 'Здесь кандидаты показывают себя через реальные проекты. Мы видим не только резюме, но и мышление, инициативу и потенциал человека.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85' },
]

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0)
  const item = items[index]
  return (
    <section className="testimonial-section">
      <div className="testimonial-photo" style={{ backgroundImage: `url(${item.image})` }} />
      <div className="testimonial-copy">
        <Quote size={38} strokeWidth={1.5} />
        <p className="home-kicker">Истории сообщества</p>
        <blockquote>{item.text}</blockquote>
        <div className="testimonial-person"><strong>{item.name}</strong><span>{item.role}</span></div>
        <div className="testimonial-controls">
          <button onClick={() => setIndex((index - 1 + items.length) % items.length)} aria-label="Предыдущий отзыв"><ArrowLeft size={18} /></button>
          <span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <button onClick={() => setIndex((index + 1) % items.length)} aria-label="Следующий отзыв"><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}
