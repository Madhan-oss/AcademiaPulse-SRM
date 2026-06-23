import { useState, useEffect, useCallback } from 'react'
import { api } from '@/lib/api'
import type { AttendanceItem } from '@/lib/api'

export function useAttendance() {
  const [data, setData] = useState<AttendanceItem[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<'database' | 'stub'>('stub')

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.getAttendance()
      setData(res.data)
      setSource(res.source)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load attendance')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetch() }, [fetch])

  return { data, loading, error, source, refetch: fetch }
}
