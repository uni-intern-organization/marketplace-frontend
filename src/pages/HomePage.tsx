import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, Building2, CalendarDays, MapPin, Search } from 'lucide-react'
import { vacanciesApi } from '../api'
import type { Vacancy } from '../types'
import { HeroSection } from '../components/home/HeroSection'
import { ProductCards } from '../components/home/ProductCards'
import { StatsSection } from '../components/home/StatsSection'
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel'

const fallbackOpportunities = [
  { id: '1', title: 'Product Design Intern', company_name: 'Kaspi Lab', city: 'Алматы', employment_type: 'Стажировка', deadline: '14 июня', image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85' },
  { id: '2', title: 'Junior Frontend Developer', company_name: 'Aviata', city: 'Астана', employment_type: 'Гибрид', deadline: '18 июня', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85' },
  { id: '3', title: 'Marketing Trainee', company_name: 'Freedom', city: 'Алматы', employment_type: 'Стажировка', deadline: '21 июня', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85' },
  { id: '4', title: 'Data Analytics Intern', company_name: 'Kolesa Group', city: 'Удалённо', employment_type: 'Part-time', deadline: '25 июня', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85' },
]

const cityPanels = [
  { title: 'Алматы', caption: 'Креатив, технологии и финтех', count: '1 240 возможностей', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=85' },
  { title: 'Астана', caption: 'GovTech, аналитика и большие команды', count: '860 возможностей', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=85' },
  { title: 'Удалённо', caption: 'Работай с командами без границ', count: '2 100 возможностей', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85' },
]

const articles = [
  { tag: 'Карьера', date: '04.06.2026', title: 'Как получить первую стажировку без опыта', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85' },
  { tag: 'Навыки', date: '29.05.2026', title: 'Портфолио, которое хочется открыть', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85' },
  { tag: 'Истории', date: '21.05.2026', title: 'Из хакатона в продуктовую команду', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85' },
]

export function HomePage() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState<Vacancy[]>([])
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('')
  const [format, setFormat] = useState('')

  useEffect(() => {
    vacanciesApi.list({ limit: 4 }).then(({ data }) => setJobs(data.slice(0, 4))).catch(() => setJobs([]))
  }, [])

  const search = (event: FormEvent) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (city) params.set('location', city)
    if (format) params.set('employment_type', format)
    navigate(`/jobs${params.size ? `?${params}` : ''}`)
  }

  const opportunities = jobs.length
    ? jobs.slice(0, 4).map((job, index) => ({
        id: job.id,
        title: job.title,
        company_name: job.company_name || 'Компания Steppy',
        city: job.location || 'Казахстан',
        employment_type: job.employment_type || 'Стажировка',
        deadline: 'Отклик открыт',
        image: fallbackOpportunities[index]?.image || fallbackOpportunities[0].image,
      }))
    : fallbackOpportunities

  return (
    <div className="home-editorial">
      <HeroSection />

      <section className="home-section home-intro" id="discover">
        <p className="home-kicker">Возможности начинаются здесь</p>
        <div className="home-intro-grid">
          <h2>Твоя карьера не обязана ждать диплома.</h2>
          <p>Steppy соединяет амбициозных студентов с командами, которым важны энергия, свежий взгляд и желание делать настоящее дело.</p>
        </div>
      </section>

      <ProductCards />

      <section className="home-section home-search-wrap">
        <div className="home-section-heading">
          <div>
            <p className="home-kicker">Найди своё</p>
            <h2>Тысячи способов начать</h2>
          </div>
          <p>Фильтруй возможности по тому, что действительно важно тебе.</p>
        </div>
        <form className="home-search" onSubmit={search}>
          <label>
            <span>Ключевое слово</span>
            <div><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Дизайн, аналитика, frontend..." /></div>
          </label>
          <label>
            <span>Город</span>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">Любой город</option><option>Алматы</option><option>Астана</option><option>Удалённо</option>
            </select>
          </label>
          <label>
            <span>Формат</span>
            <select value={format} onChange={(e) => setFormat(e.target.value)}>
              <option value="">Любой формат</option><option>Стажировка</option><option>Part-time</option><option>Фриланс</option>
            </select>
          </label>
          <button type="submit">Найти <ArrowRight size={17} /></button>
        </form>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <div><p className="home-kicker">Выбор редакции</p><h2>Актуальные возможности</h2></div>
          <Link to="/jobs" className="home-text-link">Смотреть все <ArrowRight size={17} /></Link>
        </div>
        <div className="opportunity-grid">
          {opportunities.map((job) => (
            <Link to={jobs.length ? `/jobs/${job.id}` : '/jobs'} className="opportunity-card" key={job.id}>
              <div className="opportunity-image" style={{ backgroundImage: `url(${job.image})` }}>
                <span>{job.employment_type}</span>
              </div>
              <div className="opportunity-body">
                <p className="opportunity-company"><Building2 size={15} /> {job.company_name}</p>
                <h3>{job.title}</h3>
                <div className="opportunity-meta">
                  <span><MapPin size={14} />{job.city}</span>
                  <span><CalendarDays size={14} />{job.deadline}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mission-banner">
        <div className="mission-overlay" />
        <div className="mission-content">
          <p className="home-kicker light">Почему Steppy</p>
          <h2>Первый опыт меняет всё.</h2>
          <p>Мы создаём пространство, где молодым специалистам доверяют важные задачи, а компании находят людей, способных двигать их вперёд.</p>
          <Link to="/register" className="home-outline-button">Стать частью Steppy <ArrowRight size={18} /></Link>
        </div>
        <StatsSection />
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <div><p className="home-kicker">Где начинать</p><h2>Популярные направления</h2></div>
        </div>
        <div className="city-panels">
          {cityPanels.map((panel) => (
            <Link to="/jobs" className="city-panel" key={panel.title} style={{ backgroundImage: `url(${panel.image})` }}>
              <div><span>{panel.count}</span><h3>{panel.title}</h3><p>{panel.caption}</p></div>
              <ArrowRight size={24} />
            </Link>
          ))}
        </div>
      </section>

      <TestimonialsCarousel />

      <section className="home-section home-journal">
        <div className="home-section-heading">
          <div><p className="home-kicker">Журнал Steppy</p><h2>Идеи для следующего шага</h2></div>
          <Link to="/blog" className="home-text-link">Все материалы <ArrowRight size={17} /></Link>
        </div>
        <div className="journal-grid">
          {articles.map((article, index) => (
            <Link to="/blog" key={article.title} className={`journal-card ${index === 0 ? 'journal-card-large' : ''}`}>
              <img src={article.image} alt="" />
              <div><p>{article.tag} · {article.date}</p><h3>{article.title}</h3><span>Читать статью <ArrowRight size={15} /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-final-cta">
        <BriefcaseBusiness size={28} />
        <h2>Готов к возможности, которая изменит маршрут?</h2>
        <div><Link to="/register">Создать профиль</Link><Link to="/recruiter/jobs/new">Разместить вакансию</Link></div>
      </section>
    </div>
  )
}
