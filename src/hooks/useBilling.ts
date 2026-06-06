import { useCallback, useEffect, useState } from 'react'
import { billingApi } from '../api'
import type { BillingMe } from '../types/billing'

let cache: BillingMe | null = null
let listeners: Array<() => void> = []

function notify() {
  listeners.forEach((fn) => fn())
}

export function invalidateBilling() {
  cache = null
  notify()
}

export function useBilling(enabled = true) {
  const [me, setMe] = useState<BillingMe | null>(cache)
  const [loading, setLoading] = useState(enabled && cache === null)

  const load = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    try {
      const { data } = await billingApi.getMe()
      cache = data
      setMe(data)
    } catch {
      setMe(null)
    } finally {
      setLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    const sub = () => {
      setMe(cache)
    }
    listeners.push(sub)
    return () => {
      listeners = listeners.filter((fn) => fn !== sub)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    if (cache) {
      setMe(cache)
      setLoading(false)
      return
    }
    load()
  }, [enabled, load])

  const refresh = useCallback(async () => {
    invalidateBilling()
    await load()
  }, [load])

  const daysUntilExpiry = me?.plan_expires_at
    ? Math.ceil((new Date(me.plan_expires_at).getTime() - Date.now()) / (24 * 60 * 60 * 1000))
    : null

  const subscriptionStatus =
    !me || me.plan === 'free' || !me.is_pro
      ? 'none'
      : daysUntilExpiry != null && daysUntilExpiry <= 0
        ? 'expired'
        : daysUntilExpiry != null && daysUntilExpiry <= 7
          ? 'expiring'
          : 'active'

  return { me, loading, refresh, daysUntilExpiry, subscriptionStatus, isPaid: !!me?.is_pro }
}
