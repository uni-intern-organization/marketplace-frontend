import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const cards = [
  { to: '/jobs', number: '01', title: 'Стажировки', desc: 'Начни карьеру в сильной команде и получи опыт, который ценится.', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85' },
  { to: '/freelance', number: '02', title: 'Фриланс', desc: 'Бери реальные задачи, собирай портфолио и зарабатывай навыками.', image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1200&q=85' },
  { to: '/hackathons', number: '03', title: 'Хакатоны', desc: 'Собирай команду, решай вызовы индустрии и становись заметнее.', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85' },
]

export function ProductCards() {
  return (
    <section className="product-panels">
      {cards.map((card) => (
        <Link key={card.to} to={card.to} className="product-panel" style={{ backgroundImage: `url(${card.image})` }}>
          <div className="product-panel-overlay" />
          <div className="product-panel-top"><span>{card.number}</span><ArrowUpRight size={22} /></div>
          <div className="product-panel-copy"><h3>{card.title}</h3><p>{card.desc}</p></div>
        </Link>
      ))}
    </section>
  )
}
