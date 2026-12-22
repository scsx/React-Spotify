import { useState } from 'react'

import { Link } from 'react-router-dom'

import { TSpotifyGenres } from '@/types/SpotifyGenres'
import { PlusCircle } from 'lucide-react'

import Text from '@/components/shared/Text'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface TArtistsGenresProps {
  genres: TSpotifyGenres
}

const ArtistsGenres: React.FC<TArtistsGenresProps> = ({ genres }): JSX.Element => {
  const [searchQuery, setSearchQuery] = useState<string[]>([])

  const addToSearch = (genre: string) => {
    if (!searchQuery.includes(genre)) {
      setSearchQuery((prevSearchQuery) => [...prevSearchQuery, genre])
    }
  }

  const badgeColors = 'dark:text-gray-200 hover:text-primary dark:hover:text-primary'

  const renderPlusWithTooltip = (brand: string, genre: string): JSX.Element => {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="p-1.5 pr-2">
            <PlusCircle
              onClick={() => addToSearch(`${brand}:${genre}`)}
              className={`text-xl ${badgeColors}`}
            />
          </TooltipTrigger>
          <TooltipContent>
            <div>Add to search</div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  const renderSpotifyGenres = (): JSX.Element[] | null => {
    if (genres && genres.length > 0) {
      return genres.map((genre) => {
        return (
          <div
            key={genre}
            className="flex mt-3 mr-3 font-normal bg-secondary dark:bg-card rounded-lg"
          >
            <Link to={`/genres/spotify:${genre}`} className={`p-1.5 pl-3 text-sm ${badgeColors}`}>
              {genre}
            </Link>
            <Separator
              orientation="vertical"
              className="h-full mx-0.5 w-px bg-white dark:bg-black"
            />
            {renderPlusWithTooltip('spotify', genre)}
          </div>
        )
      })
    } else {
      return null
    }
  }

  return (
    <div className="mb-14">
      <Text variant="h2" className="mb-4">
        Genres
      </Text>
      <div className="flex flex-wrap">{renderSpotifyGenres()}</div>
      {searchQuery.length === 0 ? (
        <Text color="gray" className="mt-8">
          Click on a genre to search or select with <PlusCircle className="inline" /> to search
          for multiple genres.
        </Text>
      ) : (
        <div className="mt-8 text-gray-500 text-sm">
          Search for{' '}
          <Badge
            variant="outline"
            className="text-sm mt-2 mr-2 font-normal bg-slate-200 hover:bg-primary dark:hover:text-white dark:text-muted-foreground"
          >
            <Link to={`/genres/${searchQuery}`}>{searchQuery}</Link>
          </Badge>
        </div>
      )}
    </div>
  )
}

export default ArtistsGenres
