import { useEffect, useRef, useState, type ReactNode } from 'react'

import { bannersApi, type BannerCampaign, type BannerPlacementCode } from '../../api/banners'
import { resolveBannerImageUrl } from '../../utils/bannerImage'

const INTERVAL_MS = 5500
const FALLBACK_BG = '#13251f'

function impressionKey(id: string) {
  return `banner_imp_${id}`
}

interface CatalogPageHeaderProps {
  placement: BannerPlacementCode
  children: ReactNode
  /** Reserve left gap matching catalog sidebar (px). Omit for full-width title row. */
  sidebarWidth?: number
}

export function CatalogPageHeader({ placement, children, sidebarWidth }: CatalogPageHeaderProps) {
  const [banners, setBanners] = useState<BannerCampaign[]>([])
  const [active, setActive] = useState(0)
  const paused = useRef(false)

  useEffect(() => {
    bannersApi
      .getActive(placement)
      .then(({ data }) => setBanners(data.banners ?? (data.banner ? [data.banner] : [])))
      .catch(() => setBanners([]))
  }, [placement])

  const slides = banners
    .map((b) => ({ ...b, src: resolveBannerImageUrl(b.image_url) }))
    .filter((b) => b.src)

  useEffect(() => {
    setActive(0)
  }, [slides.length])

  useEffect(() => {
    if (!slides.length) return
    const banner = slides[active % slides.length]
    if (!banner?.id || sessionStorage.getItem(impressionKey(banner.id))) return
    sessionStorage.setItem(impressionKey(banner.id), '1')
    bannersApi.trackImpression(banner.id).catch(() => {})
  }, [active, slides])

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = window.setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % slides.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [slides.length])

  const hasBanner = slides.length > 0

  return (
    <header
      className="catalog-page-header"
      style={!hasBanner ? { background: FALLBACK_BG } : undefined}
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
    >
      {hasBanner && (
        <div className="catalog-page-header__bg" aria-hidden>
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="catalog-page-header__slide"
              style={{
                backgroundImage: `url(${slide.src})`,
                opacity: index === active % slides.length ? 1 : 0,
              }}
            />
          ))}
        </div>
      )}
      <div className="catalog-page-header__scrim" aria-hidden />
      {slides.length > 1 && (
        <div className="catalog-page-header__dots" aria-hidden>
          {slides.map((slide, index) => (
            <span key={slide.id} className={index === active % slides.length ? 'is-active' : ''} />
          ))}
        </div>
      )}
      <div className="catalog-page-header__inner">
        {sidebarWidth != null && (
          <div className="catalog-page-header__sidebar-gap hidden shrink-0 lg:block" style={{ width: sidebarWidth }} />
        )}
        <div className="catalog-page-header__content min-w-0 flex-1">{children}</div>
      </div>
    </header>
  )
}
