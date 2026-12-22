import { useEffect, useState } from 'react'

import { useLocation, useParams } from 'react-router-dom'

import { TSpotifyArtist } from '@/types/SpotifyArtist'
import { twMerge } from 'tailwind-merge'

import AlbumsAndBio from '@/components/Artist/AlbumsAndBio'
import ArtistHero from '@/components/Artist/ArtistHero'
import ArtistsGenres from '@/components/Artist/ArtistsGenres'
import SimilarArtists from '@/components/Artist/SimilarArtists'
import TopTracks from '@/components/Artist/TopTracks'
import Loading from '@/components/shared/Loading'
import Text from '@/components/shared/Text'
import { AspectRatio } from '@/components/ui/aspect-ratio'

import { getSpotifyArtist } from '@/services/spotify/getSpotifyArtist'
import { getSpotifyArtistIsFollowedByUser } from '@/services/spotify/getSpotifyArtistIsFollowedByUser'

const ArtistDetailLayout = (): JSX.Element => {
  const { artistId } = useParams<string>()
  const location = useLocation()

  const [artist, setArtist] = useState<TSpotifyArtist | null>(null)
  const [artistHasImage, setArtistHasImage] = useState<boolean>(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFollowed, setIsFollowed] = useState<boolean>(false)

  useEffect(() => {
    const fetchData = async () => {
      if (!artistId) {
        setError('Artist ID not provided.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const fetchedArtist = await getSpotifyArtist(artistId)
        console.log('Spotify artist genres:', {
          id: fetchedArtist.id,
          name: fetchedArtist.name,
          genres: fetchedArtist.genres,
        })
        setArtist(fetchedArtist)
        setArtistHasImage(!!(fetchedArtist.images && fetchedArtist.images.length > 0))

        const followed = await getSpotifyArtistIsFollowedByUser(artistId)
        setIsFollowed(followed)

      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('Erro ao carregar artista.')
        }
        setArtist(null)
      } finally {
        setLoading(false)
      }
    }

    void fetchData()
  }, [artistId])

  useEffect(() => {
    window.scrollTo({ top: 0 })
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [location.pathname])

  if (loading) {
    return (
      <div className="flex flex-col flex-1 justify-center items-center h-[600px]">
        <Loading />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col flex-1 justify-center items-center h-[600px]">
        <Text variant="paragraph">{error}</Text>
      </div>
    )
  }

  if (!artist) return <></>

  return (
    <>
      <ArtistHero artist={artist} isFollowed={isFollowed} />

      <div className="relative container">
        <div className="grid grid-cols-4 gap-16">
          <div className="col-span-2">
            <AlbumsAndBio artistName={artist.name} artistURI={artist.uri} />
          </div>

          <div className={twMerge('col-span-2', artistHasImage ? 'pt-16' : 'pt-56')}>
            <div className="grid grid-cols-3 gap-8 -mt-28">
              <div className="col-start-2 col-end-4">
                {artistHasImage && (
                  <AspectRatio ratio={1} className="rounded-sm overflow-hidden">
                    <img
                      className="rounded-sm p-1 bg-white dark:bg-black"
                      src={`${artist.images[0].url}`}
                      alt=""
                    />
                  </AspectRatio>
                )}
              </div>
            </div>

            <TopTracks artistId={artist.id} />

            {artist.genres?.length > 0 ? (
              <>
                <ArtistsGenres genres={artist.genres} />
                <SimilarArtists artistId={artist.id} />
              </>
            ) : (
              <div className="mb-14">
                <Text variant="h2" className="mb-4">
                  Genres
                </Text>
                <Text color="gray">
                  Spotify is changing genre availability in its API. No genres were returned
                  for this artist, so genre-based similar artist suggestions are also
                  unavailable.
                </Text>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default ArtistDetailLayout
