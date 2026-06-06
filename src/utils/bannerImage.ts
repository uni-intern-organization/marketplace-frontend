import type { BannerPlacement, BannerPlacementCode } from '../api/banners'
import { API_BASE_URL } from './constants'

/** Resolve banner image URL (API-relative paths need API base in production). */
export function resolveBannerImageUrl(url?: string): string {
  if (!url) return ''
  if (url.startsWith('/api/')) {
    const base = API_BASE_URL.replace(/\/$/, '')
    return base ? `${base}${url}` : url
  }
  return url
}

export const BANNER_TOLERANCE = 0.05
export const MAX_BANNER_FILE_BYTES = 10 * 1024 * 1024 // 10 MB
export const MIN_BANNER_ABS_WIDTH = 200
export const MIN_BANNER_ABS_HEIGHT = 50

/** Alternate accepted sizes per slot (primary size comes from API). */
export const BANNER_ALT_SIZES: Partial<Record<BannerPlacementCode, Array<[number, number]>>> = {
  home_hero: [[640, 360]],
  jobs_inline: [[336, 280]],
  hackathons_top: [[728, 90]],
}

export function getAllowedBannerSizes(placement: Pick<BannerPlacement, 'code' | 'width' | 'height'>): Array<[number, number]> {
  const primary: [number, number] = [placement.width, placement.height]
  const alts = BANNER_ALT_SIZES[placement.code as BannerPlacementCode] ?? []
  return [primary, ...alts]
}

export function sizeWithinTolerance(actualW: number, actualH: number, expectW: number, expectH: number): boolean {
  const minW = expectW * (1 - BANNER_TOLERANCE)
  const maxW = expectW * (1 + BANNER_TOLERANCE)
  const minH = expectH * (1 - BANNER_TOLERANCE)
  const maxH = expectH * (1 + BANNER_TOLERANCE)
  return actualW >= minW && actualW <= maxW && actualH >= minH && actualH <= maxH
}

export function aspectRatioWithinTolerance(actualW: number, actualH: number, expectW: number, expectH: number): boolean {
  if (expectW <= 0 || expectH <= 0 || actualW <= 0 || actualH <= 0) return false
  if (actualW < MIN_BANNER_ABS_WIDTH || actualH < MIN_BANNER_ABS_HEIGHT) return false
  const expected = expectW / expectH
  const actual = actualW / actualH
  return Math.abs(actual - expected) / expected <= BANNER_TOLERANCE
}

export function validateBannerDimensions(
  actualW: number,
  actualH: number,
  allowed: Array<[number, number]>,
): boolean {
  return allowed.some(
    ([w, h]) => sizeWithinTolerance(actualW, actualH, w, h) || aspectRatioWithinTolerance(actualW, actualH, w, h),
  )
}

export function formatSizeRange(w: number, h: number): string {
  const minW = Math.round(w * (1 - BANNER_TOLERANCE))
  const maxW = Math.round(w * (1 + BANNER_TOLERANCE))
  const minH = Math.round(h * (1 - BANNER_TOLERANCE))
  const maxH = Math.round(h * (1 + BANNER_TOLERANCE))
  return `${w}×${h} px (${minW}–${maxW} × ${minH}–${maxH})`
}

export function formatAllowedSizesLabel(placement: Pick<BannerPlacement, 'code' | 'width' | 'height'>): string {
  const sizes = getAllowedBannerSizes(placement).map(([w, h]) => formatSizeRange(w, h)).join(' · ')
  return `${sizes} · то же соотношение сторон (±5%), от ${MIN_BANNER_ABS_WIDTH}×${MIN_BANNER_ABS_HEIGHT} px`
}

export function readImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve({ width: img.naturalWidth, height: img.naturalHeight })
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('invalid image'))
    }
    img.src = url
  })
}

export async function validateBannerImageFile(
  file: File,
  placement: Pick<BannerPlacement, 'code' | 'width' | 'height'>,
): Promise<{ ok: true } | { ok: false; actual: string; expected: string }> {
  if (file.size > MAX_BANNER_FILE_BYTES) {
    return { ok: false, actual: `${(file.size / 1024 / 1024).toFixed(1)} MB`, expected: '≤ 10 MB' }
  }
  const allowed = getAllowedBannerSizes(placement)
  const expected = formatAllowedSizesLabel(placement)
  try {
    const { width, height } = await readImageDimensions(file)
    if (!validateBannerDimensions(width, height, allowed)) {
      return { ok: false, actual: `${width}×${height} px`, expected }
    }
    return { ok: true }
  } catch {
    return { ok: false, actual: '—', expected }
  }
}
