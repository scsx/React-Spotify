import { useMemo } from 'react'

import { useAllGenres } from '@/hooks/useAllGenres'
import { useTopGenres } from '@/hooks/useTopGenres'
import { scaleLog } from '@visx/scale'

import Loading from '@/components/shared/Loading'
import Text from '@/components/shared/Text'

type Genre = {
  genre: string
  count: number
}

const GenresList = ({ genres }: { genres: Genre[] }) => {
  const sortedGenres = useMemo(
    () => [...genres].sort((a, b) => b.count - a.count),
    [genres]
  )

  const fontScale = useMemo(() => {
    const values = sortedGenres.map((genre) => genre.count)
    if (values.length === 0 || Math.min(...values) === Math.max(...values)) return null

    return scaleLog({
      domain: [Math.min(...values), Math.max(...values)],
      range: [16, 48],
    })
  }, [sortedGenres])

  return (
    <div className="flex w-full flex-wrap gap-x-6 gap-y-2">
      {sortedGenres.map((genre) => (
        <span
          key={genre.genre}
          className="inline-block max-w-full break-words text-center font-light text-primary"
          style={{
            fontSize: `${(fontScale ? fontScale(genre.count) : 32) * 1.15}px`,
            overflowWrap: 'anywhere',
          }}
        >
          {genre.genre}{' '}
          <span className="whitespace-nowrap text-[0.5em] text-white">
            {genre.count}
          </span>
        </span>
      ))}
    </div>
  )
}

const GenresPageLayout = () => {
  const { topGenres, isLoading: isLoadingTopGenres } = useTopGenres()
  const {
    allGenres,
    isLoading: isLoadingAllGenres,
    error,
  } = useAllGenres()

  let topGenresContent = <Text>No genres found</Text>

  if (isLoadingTopGenres) {
    topGenresContent = <Loading />
  } else if (topGenres.length > 0) {
    topGenresContent = <GenresList genres={topGenres} />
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
              {genre}{' '}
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