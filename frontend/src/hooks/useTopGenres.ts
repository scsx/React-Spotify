import { useEffect, useState } from 'react'
import { liveQuery } from 'dexie'

import { db } from '@/lib/index-db'

export function useTopGenres(limit = 30) {
  const [topGenres, setTopGenres] = useState<{ genre: string; count: number }[]>([])
  const [totalTracks, setTotalTracks] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const subscription = liveQuery(() => db.topGenres.get('latest')).subscribe({
      next: (result) => {
        setTopGenres((result?.genres ?? []).slice(0, limit))
        setTotalTracks(result?.totalTracks ?? null)
        setIsLoading(false)
      },
      error: (error) => {
        console.error('Error loading top genres:', error)
        setTopGenres([])
        setTotalTracks(null)
        setIsLoading(false)
      },
    })

    return () => subscription.unsubscribe()
  }, [limit])

  return { topGenres, totalTracks, isLoading }
}