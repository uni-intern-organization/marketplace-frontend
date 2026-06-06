import { useEffect, useState, type ReactNode } from 'react'

import { bannersApi, type BannerCampaign, type BannerPlacementCode } from '../../api/banners'
import { BannerCarousel } from './BannerCarousel'

interface BannerSlotProps {
  placement: BannerPlacementCode
  className?: string
  fallback?: ReactNode
  objectFit?: 'cover' | 'contain'
}

export function BannerSlot({ placement, className = '', fallback = null, objectFit = 'cover' }: BannerSlotProps) {
  const [banners, setBanners] = useState<BannerCampaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    bannersApi
      .getActive(placement)
      .then(({ data }) => setBanners(data.banners ?? (data.banner ? [data.banner] : [])))
      .catch(() => setBanners([]))
      .finally(() => setLoading(false))
  }, [placement])

  if (loading) {
    return <div className={`animate-pulse rounded-lg bg-slate-100 ${className}`} style={{ minHeight: 80 }} />
  }

  if (!banners.length) {
    return <>{fallback}</>
  }

  return <BannerCarousel banners={banners} className={className} objectFit={objectFit} />
}
