import { useEffect, useState } from 'react'
import { liveQuery } from 'dexie'

import { db } from '@/lib/index-db'

export function useAllGenres() {
  const [allGenres, setAllGenres] = useState<{ genre: string; count: number }[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const subscription = liveQuery(() => db.topGenres.get('latest')).subscribe({
      next: (result) => {
        if (result?.status === 'error' && !result.allGenres) {
          setAllGenres([])
          setError(result.error ?? 'Unable to load all genres')
          setIsLoading(false)
          return
        }

        if (result?.allGenres) {
          setAllGenres(result.allGenres)
          setError(result.status === 'error' ? result.error ?? 'Unable to refresh all genres' : null)
          setIsLoading(false)
          return
        }

        setAllGenres([])
        setError(null)
        setIsLoading(true)
      },
      error: (subscriptionError) => {
        console.error('Error loading all genres:', subscriptionError)
        setAllGenres([])
        setError(subscriptionError instanceof Error ? subscriptionError.message : 'Unable to load all genres')
        setIsLoading(false)
      },
    })

    return () => subscription.unsubscribe()
  }, [])

  return { allGenres, isLoading, error }
}
