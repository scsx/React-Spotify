import { useEffect, useState } from 'react'

import { TSpotifyArtist } from '@/types/SpotifyArtist'
import { FaSpotify } from 'react-icons/fa'

import CardArtist from '@/components/Artist/CardArtist'
import { Badge } from '@/components/ui/badge'

import spotifySearch from '@/services/spotify/spotifySearch'

type TGenresFinderLayoutProps = {
  genresNames: string
}

const GenresFinderLayout = ({ genresNames }: TGenresFinderLayoutProps): JSX.Element => {
  const initialArtistState: TSpotifyArtist[] = []

  const [spotifyGenres, setSpotifyGenres] = useState<string[]>([])
  const [artistsSpotify, setArtistsSpotify] = useState(initialArtistState)

  // Get genres from params.
  useEffect(() => {
    if (genresNames) {
      const allGenres: string[] = genresNames.split(',').map((genre) => genre.trim())

      const newSpotifyGenres: string[] = []
      allGenres.forEach((genre) => {
        if (genre.startsWith('spotify:')) {
          newSpotifyGenres.push(genre.substring('spotify:'.length))
        }
      })

      setSpotifyGenres(newSpotifyGenres)
    }
  }, [genresNames])

  // Search for Spotify genres/tags.
  useEffect(() => {
    if (spotifyGenres.length > 0) {
      const fetchSpotifyArtistsByGenre = async () => {
        try {
          const formattedGenres = spotifyGenres.map((genre) => genre.replace(/\s/g, '-')).join(',')

          const results = await spotifySearch('', 'artist', formattedGenres)
          const artistsData = results.artists?.items as TSpotifyArtist[]
          setArtistsSpotify(artistsData)
        } catch (error) {
          console.error('Error searching Spotify artists by genre:', error)
        }
      }

      fetchSpotifyArtistsByGenre()
    }
  }, [spotifyGenres])

  return (
    <div className="genres__results mt-4">
      <div className="genres__spotify">
        <h3 className="text-xl mb-4">
          <FaSpotify className="inline-block text-primary mr-1" /> Spotify Results for{' '}
          {spotifyGenres.map((genre, index) => (
            <Badge key={index} variant="outline" className="font-normal text-sm">
              {genre}
            </Badge>
          ))}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {artistsSpotify.length > 0 &&
            artistsSpotify.map((artist) => (
              <CardArtist key={artist.id} artist={artist} classes="mb-1 col-span-2 md:col-span-1" />
            ))}
        </div>
      </div>

    </div>
  )
}

export default GenresFinderLayout
