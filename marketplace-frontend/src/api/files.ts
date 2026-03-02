import { api } from './client'

export const filesApi = {
  uploadResume(file: File) {
    const form = new FormData()
    form.append('file', file)
    return api.post<{ object_key: string }>('/api/files/resume', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  uploadLogo(file: File) {
    const form = new FormData()
    form.append('logo', file)
    return api.post<{ object_key: string }>('/api/files/logo', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  getFileUrl(key: string) {
    return api.get<{ url: string }>(`/api/files/url?key=${encodeURIComponent(key)}`)
  },
}
