import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { bannersApi, type BannerCampaign } from '../../api/banners'
import { resolveBannerImageUrl } from '../../utils/bannerImage'

const DEFAULT_INTERVAL_MS = 5000

function impressionKey(id: string) {
  return `banner_imp_${id}`
}

function trackImpressionOnce(id: string) {
  if (sessionStorage.getItem(impressionKey(id))) return
  sessionStorage.setItem(impressionKey(id), '1')
  bannersApi.trackImpression(id).catch(() => {})
}

interface BannerCarouselProps {
  banners: BannerCampaign[]
  className?: string
  intervalMs?: number
  objectFit?: 'cover' | 'contain'
  showDots?: boolean
}

export function BannerCarousel({
  banners,
  className = '',
  intervalMs = DEFAULT_INTERVAL_MS,
  objectFit = 'cover',
  showDots = true,
}: BannerCarouselProps) {
  const [active, setActive] = useState(0)
  const [failedIds, setFailedIds] = useState<Set<string>>(() => new Set())
  const paused = useRef(false)

  const visible = banners.filter((b) => !failedIds.has(b.id) && resolveBannerImageUrl(b.image_url))

  useEffect(() => {
    setActive(0)
    setFailedIds(new Set())
  }, [banners])

  useEffect(() => {
    if (!visible.length) return
    const idx = active % visible.length
    trackImpressionOnce(visible[idx].id)
  }, [active, visible])

  useEffect(() => {
    if (visible.length <= 1) return
    const timer = window.setInterval(() => {
      if (!paused.current) {
        setActive((i) => (i + 1) % visible.length)
      }
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [visible.length, intervalMs])

  const onClick = useCallback((id: string) => {
    bannersApi.trackClick(id).catch(() => {})
  }, [])

  const onImgError = useCallback((id: string) => {
    setFailedIds((prev) => new Set(prev).add(id))
  }, [])

  if (!visible.length) return null

  const current = active % visible.length
  const fitClass = objectFit === 'cover' ? 'object-cover' : 'object-contain'

  return (
    <div
      className={`banner-carousel group relative overflow-hidden rounded-lg bg-slate-100 ${className}`}
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
    >
      {visible.map((banner, index) => {
        const imageSrc = resolveBannerImageUrl(banner.image_url)
        const isActive = index === current
        const isInternal = banner.link_url.startsWith('/')
        const img = (
          <img
            src={imageSrc}
            alt=""
            className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
            loading={index === 0 ? 'eager' : 'lazy'}
            onError={() => onImgError(banner.id)}
          />
        )
        const slideClass = `absolute inset-0 block transition-opacity duration-700 ease-in-out ${
          isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`

        if (isInternal) {
          return (
            <Link
              key={banner.id}
              to={banner.link_url}
              onClick={() => onClick(banner.id)}
              className={slideClass}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
            >
              {img}
            </Link>
          )
        }

        return (
          <a
            key={banner.id}
            href={banner.link_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onClick(banner.id)}
            className={slideClass}
            aria-hidden={!isActive}
            tabIndex={isActive ? 0 : -1}
          >
            {img}
          </a>
        )
      })}

      {showDots && visible.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-gradient-to-t from-black/35 to-transparent px-3 pb-2 pt-6">
          {visible.map((banner, index) => (
            <span
              key={banner.id}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === current ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
