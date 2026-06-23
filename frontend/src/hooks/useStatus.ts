import { useState, useEffect, useCallback, useRef } from 'react'
import { api } from '@/lib/api'
import type { ApiStatus } from '@/lib/api'

export function useStatus(pollMs = 60000) {
  const [data, setData] = useState<ApiStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [lastRefreshAt, setLastRefreshAt] = useState<Date | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchStatus = useCallback(async () => {
    try {
      const res = await api.getStatus()
      setData(res)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Backend unreachable')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatus()
    intervalRef.current = setInterval(fetchStatus, pollMs)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [fetchStatus, pollMs])

  const triggerRefresh = useCallback(async () => {
    setRefreshing(true)
    try {
      await api.refresh()
      setLastRefreshAt(new Date())
      await fetchStatus()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Refresh failed')
    } finally {
      setRefreshing(false)
    }
  }, [fetchStatus])

  return { data, loading, error, refreshing, lastRefreshAt, triggerRefresh }
}
