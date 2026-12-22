import { useMemo } from 'react'

import { useAllGenres } from '@/hooks/useAllGenres'
import { useTopGenres } from '@/hooks/useTopGenres'

import Hyperlink from '@/components/shared/Hyperlink'
import Loading from '@/components/shared/Loading'
import Text from '@/components/shared/Text'

type Genre = {
  genre: string
  count: number
}

type GenresListProps = {
  genres: Genre[]
  totalTracks: number | null
}

const GenresList = ({ genres, totalTracks }: GenresListProps) => {
  const sortedGenres = useMemo(
    () => [...genres].sort((a, b) => b.count - a.count),
    [genres]
  )

  const maxCount = sortedGenres[0]?.count ?? 0

  return (
    <ul className="space-y-3">
      {sortedGenres.map(({ genre, count }) => {
        const width = maxCount > 0 ? (count / maxCount) * 100 : 0
        let percentage = '—'

        if (totalTracks !== null && totalTracks > 0) {
          percentage = `${((count / totalTracks) * 100).toLocaleString('pt-PT', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })}%`
        }

        return (
          <li
            key={genre}
            className="grid grid-cols-[6rem_minmax(0,1fr)_4rem] items-center gap-3 sm:grid-cols-[11rem_minmax(0,1fr)_4rem]"
          >
            <span className="break-words text-right text-sm">
              <Hyperlink
                href={`/genres/spotify:${encodeURIComponent(genre)}`}
                variant="title"
                className="break-words text-right text-sm"
              >
                {genre}
              </Hyperlink>
            </span>

            <div className="relative h-6 bg-muted">
              <div
                aria-hidden="true"
                className="h-full bg-gradient-to-r from-green-100 to-primary dark:from-white dark:to-primary"
                style={{ width: `${width}%` }}
              />
              <span className="absolute inset-y-0 right-2 flex items-center px-1 text-xs tabular-nums text-foreground">
                {count.toLocaleString('pt-PT')}
              </span>
            </div>

            <span className="text-right text-sm tabular-nums text-muted-foreground">
              {percentage}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

const GenresPageLayout = () => {
  const {
    topGenres,
    totalTracks,
    isLoading: isLoadingTopGenres,
  } = useTopGenres()

  const {
    allGenres,
    isLoading: isLoadingAllGenres,
    error,
  } = useAllGenres()

  let topGenresContent = <Text>No genres found</Text>

  if (isLoadingTopGenres) {
    topGenresContent = <Loading />
  } else if (topGenres.length > 0) {
    topGenresContent = (
      <GenresList genres={topGenres} totalTracks={totalTracks} />
    )
  }

  let allGenresContent = null

  if (isLoadingAllGenres) {
    allGenresContent = <Loading />
  } else if (allGenres.length > 0) {
    allGenresContent = (
      <ul className="columns-2 gap-6 md:columns-3 lg:columns-4">
        {[...allGenres]
          .sort((a, b) => a.genre.localeCompare(b.genre))
          .map(({ genre, count }) => (
            <li key={genre} className="mb-2 break-inside-avoid break-words">
              <Hyperlink
                href={`/genres/spotify:${encodeURIComponent(genre)}`}
                variant="title"
              >
                {genre}
              </Hyperlink>{' '}
              <span className="text-sm text-muted-foreground">({count})</span>
            </li>
          ))}
      </ul>
    )
  } else if (!error) {
    allGenresContent = <Text>No genres found</Text>
  }

  return (
    <div className="pt-8">
      <Text variant="h3" className="mb-8">
        Top {topGenres.length || 30} genres
      </Text>

      {topGenresContent}

      <Text variant="h3" className="mb-8 mt-16">
        All {allGenres.length} genres
      </Text>

      {error && <Text>{error}</Text>}
      {allGenresContent}
    </div>
  )
}

export default GenresPageLayout