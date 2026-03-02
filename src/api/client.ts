import axios, { type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios'
import { API_BASE_URL, STORAGE_TOKEN_KEY } from '../utils/constants'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(STORAGE_TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_TOKEN_KEY)
      window.dispatchEvent(new Event('auth:logout'))
    }
    const data = error.response?.data as { error?: string } | undefined
    const message = data?.error ?? error.message
    return Promise.reject(new Error(typeof message === 'string' ? message : 'Ошибка запроса'))
  }
)

export function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem(STORAGE_TOKEN_KEY)
  return token ? { Authorization: `Bearer ${token}` } : {}
}
