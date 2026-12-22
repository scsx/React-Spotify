import { useMemo } from 'react'

import { useTopGenres } from '@/hooks/useTopGenres'
import { scaleLog } from '@visx/scale'

import Loading from '@/components/shared/Loading'
import Text from '@/components/shared/Text'

const GenresPageLayout = () => {
  const { topGenres, isLoading } = useTopGenres()

  const sortedGenres = useMemo(
    () => [...topGenres].sort((a, b) => b.count - a.count),
    [topGenres]
  )

  const fontScale = useMemo(() => {
    const values = sortedGenres.map((genre) => genre.count)
    if (values.length === 0 || Math.min(...values) === Math.max(...values)) return null

    return scaleLog({
      domain: [Math.min(...values), Math.max(...values)],
      range: [16, 48],
    })
  }, [sortedGenres])

  if (isLoading) return <Loading />

  if (topGenres.length === 0) return <Text>No genres found</Text>

  return (
    <div className="pt-8">
      <Text variant="h3" className="mb-8">
        Top {sortedGenres.length} genres, based on Liked Songs
      </Text>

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

      <Text variant="h3" className="mb-8 mt-16">
        All genres, based on Liked Songs
      </Text>
    </div>
  )
}

export default GenresPageLayout
