import axios, { type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios'
import { API_BASE_URL, STORAGE_TOKEN_KEY, STORAGE_REFRESH_KEY } from '../utils/constants'
import { authApi } from './auth'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

function attachToken(config: InternalAxiosRequestConfig) {
  const raw = localStorage.getItem(STORAGE_TOKEN_KEY)
  const token = typeof raw === 'string' ? raw.trim() : ''
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  } else {
    delete (config.headers as { Authorization?: string }).Authorization
  }
  return config
}

api.interceptors.request.use(attachToken)

export const NETWORK_ERROR_CODE = 'NETWORK_ERROR'

export class ApiError extends Error {
  code?: string

  constructor(message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

function extractCodeFromResponseData(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') return undefined
  const d = data as Record<string, unknown>
  if (typeof d.code === 'string') return d.code
  return undefined
}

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
  const code = extractCodeFromResponseData(error.response.data)
  const message = fromBody ?? error.message
  return Promise.reject(
    new ApiError(typeof message === 'string' ? message : 'Ошибка запроса', code),
  )
}

let refreshPromise: Promise<string | null> | null = null

async function tryRefreshToken(): Promise<string | null> {
  const refreshRaw = localStorage.getItem(STORAGE_REFRESH_KEY)
  const refreshToken = typeof refreshRaw === 'string' ? refreshRaw.trim() : ''
  if (!refreshToken) return null

  if (!refreshPromise) {
    refreshPromise = authApi
      .refresh(refreshToken)
      .then(({ data }) => {
        if (data.token) {
          localStorage.setItem(STORAGE_TOKEN_KEY, data.token)
        }
        if (data.refresh_token) {
          localStorage.setItem(STORAGE_REFRESH_KEY, data.refresh_token)
        }
        return data.token ?? null
      })
      .catch(() => {
        localStorage.removeItem(STORAGE_TOKEN_KEY)
        localStorage.removeItem(STORAGE_REFRESH_KEY)
        window.dispatchEvent(new Event('auth:logout'))
        return null
      })
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !original.url?.includes('/api/auth/refresh') &&
      !original.url?.includes('/api/auth/login')
    ) {
      original._retry = true
      const newToken = await tryRefreshToken()
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`
        return api(original)
      }
    }
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_TOKEN_KEY)
      localStorage.removeItem(STORAGE_REFRESH_KEY)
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

export function storeAuthTokens(token: string, refreshToken?: string) {
  localStorage.setItem(STORAGE_TOKEN_KEY, token)
  if (refreshToken) {
    localStorage.setItem(STORAGE_REFRESH_KEY, refreshToken)
  }
}

export function clearAuthTokens() {
  localStorage.removeItem(STORAGE_TOKEN_KEY)
  localStorage.removeItem(STORAGE_REFRESH_KEY)
}
