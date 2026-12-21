import { useEffect, useState } from 'react'

import { getLibrarySyncResult } from '@/services/library/getLibrarySyncResult'

import { db } from '@/lib/index-db'

export function useLibraryJobStorage() {
  const [savedJobs, setSavedJobs] = useState<Record<string, number>>({})

  useEffect(() => {
    const loadSavedJobs = async () => {
      const saved = await db.libraryJobs.toArray()
      const savedMap = saved.reduce(
        (acc, item) => {
          acc[item.jobId] = item.savedAt
          return acc
        },
        {} as Record<string, number>
      )
      setSavedJobs(savedMap)
    }
    loadSavedJobs()
  }, [])

  const handleSaveToIndexDB = async (jobId: string) => {
    const result = await getLibrarySyncResult(jobId)
    const savedAt = Date.now()

    await db.transaction('rw', db.libraryJobs, async () => {
      await db.libraryJobs.clear()
      await db.libraryJobs.put({
        jobId,
        data: result,
        savedAt,
      })
    })

    setSavedJobs({ [jobId]: savedAt })
  }

  return {
    savedJobs,
    handleSaveToIndexDB,
  }
}
