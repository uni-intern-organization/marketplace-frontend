import { api, publicApi } from './client'

export type BannerPlacementCode =
  | 'home_hero'
  | 'jobs_inline'
  | 'hackathons_top'
  | 'student_dashboard'
  | 'freelance_inline'

export interface BannerPlacement {
  code: BannerPlacementCode
  name: string
  description: string
  width: number
  height: number
  price_week_kzt: number
  price_month_kzt: number
  is_active: boolean
  occupied_until?: string
  is_free?: boolean
}

export interface BannerCampaign {
  id: string
  placement_code: BannerPlacementCode
  recruiter_id?: string
  recruiter_email?: string
  image_key: string
  image_url?: string
  link_url: string
  starts_at: string
  ends_at: string
  status: string
  amount_kzt: number
  reject_reason?: string
  impressions: number
  clicks: number
  priority: number
  created_at: string
}

export const bannersApi = {
  getActive(placement: BannerPlacementCode) {
    return publicApi.get<{ banners: BannerCampaign[]; banner: BannerCampaign | null }>(
      `/api/public/banners?placement=${encodeURIComponent(placement)}`,
    )
  },

  trackImpression(id: string) {
    return publicApi.post(`/api/public/banners/impression?id=${encodeURIComponent(id)}`)
  },

  trackClick(id: string) {
    return publicApi.post(`/api/public/banners/click?id=${encodeURIComponent(id)}`)
  },

  listPlacements() {
    return api.get<{ placements: BannerPlacement[] }>('/api/banners/placements')
  },

  listMine() {
    return api.get<{ campaigns: BannerCampaign[] }>('/api/banners/mine')
  },

  get(id: string) {
    return api.get<BannerCampaign>(`/api/banners?id=${encodeURIComponent(id)}`)
  },

  quote(placement: string, startsAt: string, endsAt: string) {
    return api.get<{ amount_kzt: number }>(
      `/api/banners/quote?placement=${encodeURIComponent(placement)}&starts_at=${encodeURIComponent(startsAt)}&ends_at=${encodeURIComponent(endsAt)}`,
    )
  },

  create(data: {
    placement_code: string
    image_key: string
    link_url: string
    starts_at: string
    ends_at: string
  }) {
    return api.post<BannerCampaign>('/api/banners', data)
  },

  patch(id: string, data: { image_key: string; link_url: string; starts_at: string; ends_at: string }) {
    return api.patch<BannerCampaign>(`/api/banners?id=${encodeURIComponent(id)}`, data)
  },

  submit(id: string) {
    return api.post<{ status: string; session_id: string; amount_kzt: number }>(
      `/api/banners/submit?id=${encodeURIComponent(id)}`,
    )
  },

  extend(id: string, endsAt: string) {
    return api.post<BannerCampaign>(`/api/banners/extend?id=${encodeURIComponent(id)}`, { ends_at: endsAt })
  },

  uploadBanner(file: File, placement: string) {
    const form = new FormData()
    form.append('file', file)
    form.append('placement', placement)
    return api.post<{ object_key: string }>('/api/files/banner', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export const adminBannersApi = {
  list() {
    return api.get<{ campaigns: BannerCampaign[]; placements: BannerPlacement[] }>('/api/admin/banners')
  },

  queue() {
    return api.get<{ campaigns: BannerCampaign[] }>('/api/admin/banners/queue')
  },

  review(id: string, action: 'approve' | 'reject', opts?: { reason?: string; starts_at?: string; ends_at?: string }) {
    return api.patch<{ status: string; starts_at?: string; ends_at?: string }>(
      `/api/admin/banners?id=${encodeURIComponent(id)}`,
      { action, ...opts },
    )
  },

  create(data: {
    placement_code: string
    image_key: string
    link_url: string
    starts_at: string
    ends_at: string
    priority?: number
  }) {
    return api.post<BannerCampaign>('/api/admin/banners', data)
  },

  patchPlacement(code: string, price_week_kzt: number, price_month_kzt: number) {
    return api.patch('/api/admin/banner-placements', { code, price_week_kzt, price_month_kzt })
  },

  uploadBanner(file: File, placement: string) {
    return bannersApi.uploadBanner(file, placement)
  },
}
