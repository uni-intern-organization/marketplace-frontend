import { api } from './client'

import type { Notification, NotificationPreference } from '../types/platform'



export interface PushSubscribeRequest {

  endpoint: string

  keys: { p256dh: string; auth: string }

}



export const notificationsApi = {

  list() {

    return api.get<{ notifications: Notification[]; unread_count: number }>('/api/notifications')

  },



  markRead(ids: string[]) {

    return api.patch<{ status: string }>('/api/notifications/read', { ids })

  },



  getPreferences() {
    return api
      .get<{ preferences: NotificationPreference[] | null }>('/api/notifications/preferences')
      .then((response) => ({
        ...response,
        data: {
          ...response.data,
          preferences: Array.isArray(response.data.preferences) ? response.data.preferences : [],
        },
      }))

  },



  updatePreference(pref: NotificationPreference) {

    return api.patch<{ status: string }>('/api/notifications/preferences', pref)

  },



  pushSubscribe(data: PushSubscribeRequest) {
    return api.post<{ status: string }>('/api/notifications/push/subscribe', {
      endpoint: data.endpoint,
      p256dh: data.keys.p256dh,
      auth_key: data.keys.auth,
    })
  },

}

