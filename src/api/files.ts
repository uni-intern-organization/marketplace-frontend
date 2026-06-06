import { api } from './client'

/** URL MinIO для браузера (в Docker бэкенд отдаёт minio:9000 — в браузере подставляем localhost:9000) */
const MINIO_PUBLIC_ORIGIN = import.meta.env.VITE_MINIO_PUBLIC_URL || 'http://localhost:9000'

function toPublicFileUrl(url: string): string {
  if (!url) return url
  try {
    const u = new URL(url)
    if (u.hostname === 'minio') {
      const base = MINIO_PUBLIC_ORIGIN.replace(/\/$/, '')
      return `${base}${u.pathname}${u.search}`
    }
  } catch {
    /* ignore */
  }
  return url
}

/** Из полного URL MinIO извлекает object key (path внутри бакета). Иначе возвращает как есть (уже key). */
function extractObjectKey(keyOrUrl: string): string {
  if (!keyOrUrl || !keyOrUrl.startsWith('http')) return keyOrUrl
  try {
    const u = new URL(keyOrUrl)
    const path = u.pathname.replace(/^\/+/, '')
    const parts = path.split('/')
    if (parts.length >= 2) return parts.slice(1).join('/')
    return path
  } catch {
    return keyOrUrl
  }
}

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

  uploadAvatar(file: File) {
    const form = new FormData()
    form.append('avatar', file)
    return api.post<{ object_key: string }>('/api/files/avatar', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  /**
   * Запрашивает свежий presigned URL по ключу объекта.
   * Если передан полный URL (например из профиля) — извлекает key и запрашивает новый URL,
   * чтобы не открывать просроченную ссылку.
   */
  async getFileUrl(keyOrUrl: string): Promise<{ data: { url: string } }> {
    const key = extractObjectKey(keyOrUrl)
    const res = await api.get<{ url: string }>(`/api/files/url?key=${encodeURIComponent(key)}`)
    return {
      data: {
        url: toPublicFileUrl(res.data.url),
      },
    }
  },

  /**
   * Загружает логотип через прокси бэкенда (с авторизацией) и возвращает blob-URL для отображения в <img>.
   * Не зависит от presigned URL и MinIO хоста.
   */
  async getLogoImageUrl(keyOrUrl: string): Promise<string> {
    const key = extractObjectKey(keyOrUrl)
    const res = await api.get<Blob>(`/api/files/logo?key=${encodeURIComponent(key)}`, {
      responseType: 'blob',
    })
    const blob = res.data
    return URL.createObjectURL(blob)
  },

  /**
   * Загружает резюме через прокси бэкенда (с авторизацией) и возвращает blob-URL для скачивания в <a>.
   * Не зависит от presigned URL и MinIO хоста.
   */
  async getResumeUrl(keyOrUrl: string): Promise<string> {
    const key = extractObjectKey(keyOrUrl)
    const res = await api.get<Blob>(`/api/files/resume?key=${encodeURIComponent(key)}`, {
      responseType: 'blob',
    })
    const blob = res.data
    return URL.createObjectURL(blob)
  },

  /**
   * Загружает резюме студента через прокси бэкенда (с авторизацией) и возвращает blob-URL для открытия.
   * Может быть использовано рекруитером для просмотра резюме кандидата.
   */
  async getStudentResumeUrl(studentUserId: string): Promise<string> {
    const res = await api.get<Blob>(`/api/files/student-resume?user_id=${encodeURIComponent(studentUserId)}`, {
      responseType: 'blob',
    })
    const blob = res.data
    return URL.createObjectURL(blob)
  },

  search(query: string) {
    return api.get<any[]>(`/api/search?query=${encodeURIComponent(query)}`);
  },
}
