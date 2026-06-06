import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Play } from 'lucide-react'
import { bannersApi, type BannerCampaign } from '../../api/banners'
import { resolveBannerImageUrl } from '../../utils/bannerImage'

const DEFAULT_HERO_IMAGE = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2200&q=90'
const HERO_INTERVAL_MS = 6000

function impressionKey(id: string) {
  return `banner_imp_${id}`
}

export function HeroSection() {
  const [banners, setBanners] = useState<BannerCampaign[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    bannersApi
      .getActive('home_hero')
      .then(({ data }) => setBanners(data.banners ?? (data.banner ? [data.banner] : [])))
      .catch(() => setBanners([]))
  }, [])

  const visible = banners.filter((b) => resolveBannerImageUrl(b.image_url))
  const slideCount = visible.length

  useEffect(() => {
    setActive(0)
  }, [slideCount])

  useEffect(() => {
    if (!slideCount) return
    const banner = visible[active % slideCount]
    if (!banner?.id || sessionStorage.getItem(impressionKey(banner.id))) return
    sessionStorage.setItem(impressionKey(banner.id), '1')
    bannersApi.trackImpression(banner.id).catch(() => {})
  }, [active, slideCount, visible])

  useEffect(() => {
    if (slideCount <= 1) return
    const timer = window.setInterval(() => setActive((i) => (i + 1) % slideCount), HERO_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [slideCount])

  const fallbackImage = DEFAULT_HERO_IMAGE
  const backgrounds =
    slideCount > 0
      ? visible.map((b) => resolveBannerImageUrl(b.image_url))
      : [fallbackImage]

  return (
    <section className="hero-nord">
      {backgrounds.map((src, index) => (
        <div
          key={src + index}
          className="hero-nord-bg transition-opacity duration-[1200ms] ease-in-out"
          style={{
            backgroundImage: `url(${src})`,
            opacity: slideCount > 0 ? (index === active % slideCount ? 1 : 0) : index === 0 ? 1 : 0,
          }}
        />
      ))}
      <div className="hero-nord-scrim" />
      <div className="hero-nord-content">
        <div className="hero-nord-copy">
          <p className="hero-nord-eyebrow">Карьера начинается с первого шага</p>
          <h1>
            Найди свою
            <br />
            первую возможность.
          </h1>
          <p>Стажировки, проекты и команды, в которых твой потенциал становится настоящим опытом.</p>
          <div className="hero-nord-actions">
            <Link to="/jobs" className="hero-nord-btn-primary">
              Найти возможность <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="hero-nord-btn-secondary">
              Я работодатель
            </Link>
          </div>
        </div>
        <div className="hero-nord-foot">
          <a href="#discover">
            <ArrowDown size={17} /> Исследовать
          </a>
          <span>
            <Play size={14} fill="currentColor" /> Истории тех, кто уже начал
          </span>
        </div>
      </div>
      {slideCount > 1 && (
        <div className="hero-nord-dots" aria-hidden>
          {visible.map((b, index) => (
            <span key={b.id} className={index === active % slideCount ? 'is-active' : ''} />
          ))}
        </div>
      )}
    </section>
  )
}
