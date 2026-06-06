import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'

const sections = [
  { title: 'Возможности', links: [['Стажировки', '/jobs'], ['Фриланс', '/freelance'], ['Хакатоны', '/hackathons'], ['Career AI', '/career-ai']] },
  { title: 'Компаниям', links: [['Найти кандидатов', '/recruiter'], ['Разместить вакансию', '/recruiter/jobs/new'], ['Организовать хакатон', '/recruiter/hackathons/new']] },
  { title: 'Steppy', links: [['О платформе', '/'], ['Журнал', '/blog'], ['Отзывы', '/reviews'], ['Войти', '/login']] },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-horizon"><div /><div /><div /></div>
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo"><span>S</span> Steppy</Link>
          <p>Место, где амбиции встречаются с реальными возможностями.</p>
          <div className="footer-social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="LinkedIn">IN</a><a href="#" aria-label="Telegram"><Send size={18} /></a></div>
        </div>
        {sections.map((section) => (
          <div className="footer-column" key={section.title}><h3>{section.title}</h3>{section.links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}</div>
        ))}
        <div className="footer-newsletter"><h3>Редкие, но полезные письма</h3><p>Новые возможности и честные советы о карьере.</p><form onSubmit={(event) => event.preventDefault()}><input placeholder="Ваш email" type="email" /><button type="submit" aria-label="Подписаться"><ArrowRight size={18} /></button></form></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Steppy</span><span>Сделано для следующего поколения специалистов</span><span>Privacy · Terms</span></div>
    </footer>
  )
}
