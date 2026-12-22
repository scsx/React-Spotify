import { useEffect, useState } from 'react'

import { TSpotifyArtist } from '@/types/SpotifyArtist'

import Hyperlink from '@/components/shared/Hyperlink'
import Text from '@/components/shared/Text'

import { getSpotifySimilarArtists } from '@/services/spotify/getSpotifySimilarArtists'

import CardArtistLight from './CardArtistLight'

type SimilarArtistsProps = {
  artistId: string
}
const SimilarArtists: React.FC<SimilarArtistsProps> = ({ artistId }): JSX.Element => {
  const [spotifySimilarArtists, setSpotifySimilarArtists] = useState<TSpotifyArtist[] | null>(null)

  useEffect(() => {
    const fetchSpotifySimilarArtists = async () => {
      try {
        const data = await getSpotifySimilarArtists(artistId)
        setSpotifySimilarArtists(data.artists)
      } catch (err) {
        console.error('Error fetching Spotify similar artists:', err)
        setSpotifySimilarArtists([])
      }
    }

    if (artistId) {
      fetchSpotifySimilarArtists()
    }
  }, [artistId])

  const renderSpotifySimilar = (): JSX.Element[] | null => {
    if (spotifySimilarArtists && spotifySimilarArtists.length > 0) {
      return spotifySimilarArtists.map((artist) => {
        return <CardArtistLight key={artist.id} artist={artist} />
      })
    } else {
      return null
    }
  }

  return (
    <>
      <Text variant="h2" className="mb-4">
        Similar Artists
      </Text>

      <div className="grid grid-cols-3 gap-4">{renderSpotifySimilar()}</div>
      <Text color="gray" className="mt-4">
        The Spotify endpoint for related artists is deprecated for{' '}
        <Hyperlink
          href="https://developer.spotify.com/documentation/web-api/tutorials/implicit-flow"
          external
        >
          implicit grant
        </Hyperlink>
        . This workaround uses search and has weird suggestions.
      </Text>
    </>
  )
}

export default SimilarArtists
