import axios, { type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios'
import { API_BASE_URL, STORAGE_TOKEN_KEY } from '../utils/constants'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Запросы без Authorization — для каталога вакансий у гостей.
 * Иначе просроченный JWT в localStorage даёт 401 на публичном GET /api/vacancies и сбрасывает сессию.
 * Если 401 остаётся без токена — на бэкенде нужно разрешить анонимный GET для списка/карточки вакансии.
 */
export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const raw = localStorage.getItem(STORAGE_TOKEN_KEY)
  const token = typeof raw === 'string' ? raw.trim() : ''
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  } else {
    delete (config.headers as { Authorization?: string }).Authorization
  }
  return config
})

/** Код ошибки, когда бэкенд недоступен (нет ответа от сервера). */
export const NETWORK_ERROR_CODE = 'NETWORK_ERROR'

function extractMessageFromResponseData(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') return undefined
  const d = data as Record<string, unknown>
  if (typeof d.error === 'string') return d.error
  if (typeof d.message === 'string') return d.message
  const detail = d.detail
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail) && detail[0] && typeof detail[0] === 'object') {
    const first = detail[0] as Record<string, unknown>
    if (typeof first.msg === 'string') return first.msg
  }
  return undefined
}

function rejectWithApiMessage(error: AxiosError): Promise<never> {
  if (!error.response) {
    return Promise.reject(new Error(NETWORK_ERROR_CODE))
  }
  const fromBody = extractMessageFromResponseData(error.response.data)
  const message = fromBody ?? error.message
  return Promise.reject(new Error(typeof message === 'string' ? message : 'Ошибка запроса'))
}

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_TOKEN_KEY)
      window.dispatchEvent(new Event('auth:logout'))
    }
    return rejectWithApiMessage(error)
  },
)

publicApi.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => rejectWithApiMessage(error),
)

export function getAuthHeader(): Record<string, string> {
  const raw = localStorage.getItem(STORAGE_TOKEN_KEY)
  const token = typeof raw === 'string' ? raw.trim() : ''
  return token ? { Authorization: `Bearer ${token}` } : {}
}
