import { useState, useEffect, useCallback } from 'react'
import { api } from '@/lib/api'
import type { MarksItem } from '@/lib/api'

export function useMarks() {
  const [data, setData] = useState<MarksItem[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.getMarks()
      setData(res.data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load marks')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetch() }, [fetch])

  return { data, loading, error, refetch: fetch }
}
