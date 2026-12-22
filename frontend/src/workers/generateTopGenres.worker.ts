import { TTLibraryTopGenres } from '@/types/Library'
import { db } from '@/lib/index-db'

import { getLocalSkileyTracks } from '@/services/skiley/getLocalSkileyTracks'
import { getTopGenres } from '@/services/skiley/getTopGenres'

self.onmessage = async () => {
  try {
    console.log('[Worker] Starting top genres calculation...')

    // 1. Get Skiley liked songs
    const skileyData = await getLocalSkileyTracks()
    console.log(`[Worker] Loaded ${skileyData.length} Skiley songs`)

    // 2. Calculate the complete ordered genre list once
    const allGenres = await getTopGenres(skileyData)
    const topGenres = allGenres.slice(0, 30)
    console.log('[Worker] Top genres calculated:', topGenres)

    // 3. Save to topGenres table in IndexedDB
    const result: TTLibraryTopGenres = {
      id: 'latest',
      genres: topGenres,
      allGenres,
      totalTracks: skileyData.length,
      status: 'complete',
      updatedAt: Date.now(),
    }

    await db.topGenres.put(result)
    console.log('[Worker] Saved to IndexedDB')

    // 4. Send result back to main thread
    self.postMessage({
      success: true,
      data: topGenres,
      message: 'Top genres calculated successfully',
    })
  } catch (error) {
    console.error('[Worker] Error:', error)
    const existing = await db.topGenres.get('latest').catch(() => undefined)
    await db.topGenres.put({
      id: 'latest',
      genres: existing?.genres ?? [],
      allGenres: existing?.allGenres,
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
      updatedAt: Date.now(),
    }).catch(() => undefined)
    self.postMessage({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}
