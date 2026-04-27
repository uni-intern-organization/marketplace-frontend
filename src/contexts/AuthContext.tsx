import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authApi } from '../api'
import type { MeResponse, Role, User } from '../types'
import { STORAGE_TOKEN_KEY } from '../utils/constants'

interface AuthState {
  user: User | null
  profile: MeResponse['profile'] | null
  userId: string | null
  email: string | null
  role: Role | null
  isLoading: boolean
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<User>
  register: (email: string, password: string, role: Role) => Promise<User>
  logout: () => void
  refreshMe: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    profile: null,
    userId: null,
    email: null,
    role: null,
    isLoading: true,
    isAuthenticated: false,
  })

  const refreshMe = useCallback(async () => {
    const token = localStorage.getItem(STORAGE_TOKEN_KEY)
    if (!token) {
      setState(s => ({ ...s, user: null, profile: null, userId: null, email: null, role: null, isLoading: false, isAuthenticated: false }))
      return
    }
    try {
      const { data } = await authApi.getMe()
      setState({
        user: { id: data.user_id, email: data.email, role: data.role as Role },
        profile: data.profile ?? null,
        userId: data.user_id,
        email: data.email,
        role: data.role as Role,
        isLoading: false,
        isAuthenticated: true,
      })
    } catch {
      localStorage.removeItem(STORAGE_TOKEN_KEY)
      setState(s => ({ ...s, user: null, profile: null, userId: null, email: null, role: null, isLoading: false, isAuthenticated: false }))
    }
  }, [])

  useEffect(() => {
    refreshMe()
  }, [refreshMe])

  useEffect(() => {
    const onLogout = () => {
      setState(s => ({ ...s, user: null, profile: null, userId: null, email: null, role: null, isAuthenticated: false }))
    }
    window.addEventListener('auth:logout', onLogout)
    return () => window.removeEventListener('auth:logout', onLogout)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const { data } = await authApi.login({ email, password })
    localStorage.setItem(STORAGE_TOKEN_KEY, data.token)
    setState({
      user: data.user,
      profile: null,
      userId: data.user.id,
      email: data.user.email,
      role: data.user.role,
      isLoading: false,
      isAuthenticated: true,
    })
    await refreshMe()
    return data.user
  }, [refreshMe])

  const register = useCallback(async (email: string, password: string, role: Role) => {
    const { data } = await authApi.register({ email, password, role })
    localStorage.setItem(STORAGE_TOKEN_KEY, data.token)
    setState({
      user: data.user,
      profile: null,
      userId: data.user.id,
      email: data.user.email,
      role: data.user.role,
      isLoading: false,
      isAuthenticated: true,
    })
    await refreshMe()
    return data.user
  }, [refreshMe])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_TOKEN_KEY)
    setState(s => ({ ...s, user: null, profile: null, userId: null, email: null, role: null, isAuthenticated: false }))
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login,
      register,
      logout,
      refreshMe,
    }),
    [state, login, register, logout, refreshMe]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
