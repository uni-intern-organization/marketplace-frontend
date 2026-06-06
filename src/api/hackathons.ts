import { api, publicApi } from './client'
import type { CreateHackathonRequest, Hackathon } from '../types/hackathon'

export const hackathonsApi = {
  list() {
    return publicApi.get<Hackathon[]>('/api/hackathons')
  },
  get(id: string) {
    return api.get<Hackathon>(`/api/hackathons?id=${id}`)
  },
  listMine() {
    return api.get<Hackathon[]>('/api/hackathons?mine=true')
  },
  create(data: CreateHackathonRequest) {
    return api.post<Hackathon>('/api/hackathons', data)
  },
  publish(id: string) {
    return api.post<{ status: string; listing_fee_kzt: number }>(`/api/hackathons/publish?id=${id}`, {})
  },
  register(id: string, invite_code?: string) {
    return api.post<{ status: string }>(`/api/hackathons/register?id=${id}`, { invite_code })
  },
  createTeam(id: string, name: string) {
    return api.post<{ team_id: string; invite_code: string }>(`/api/hackathons/teams?id=${id}`, { name })
  },
  submit(id: string, artifact_key: string, team_id?: string) {
    return api.post(`/api/hackathons/submissions?id=${id}`, { artifact_key, team_id })
  },
  publishResults(id: string, results: Array<{ student_id?: string; team_id?: string; place: number; prize_amount_kzt: number; internship_offer?: boolean }>) {
    return api.post(`/api/hackathons/results?id=${id}`, { results })
  },
  leaderboard(id: string) {
    return publicApi.get<Array<{ place: number; prize_amount_kzt: number; internship_offer: boolean }>>(`/api/hackathons?leaderboard=true&id=${id}`)
  },

  listAnnouncements(id: string) {
    return publicApi.get<{ announcements: HackathonAnnouncement[] }>(`/api/hackathons/announcements?id=${encodeURIComponent(id)}`)
  },

  requestJoinTeam(id: string, teamId: string, message?: string) {
    return api.post<{ status: string }>(`/api/hackathons/team-requests?id=${encodeURIComponent(id)}`, { team_id: teamId, message })
  },

  listTeamRequests(id: string) {
    return api.get<{ requests: TeamJoinRequest[] }>(`/api/hackathons/team-requests?id=${encodeURIComponent(id)}`)
  },

  respondTeamRequest(id: string, requestId: string, accept: boolean) {
    return api.patch(`/api/hackathons/team-requests?id=${encodeURIComponent(id)}&request_id=${encodeURIComponent(requestId)}`, { accept })
  },
}

export interface HackathonAnnouncement {
  id: string
  title: string
  body: string
  created_at: string
}

export interface TeamJoinRequest {
  id: string
  team_id: string
  student_id: string
  message?: string
  status: string
}
