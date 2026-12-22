import { useParams } from 'react-router-dom'

import GenresExplorerLayout from '@/components/Genres/GenresExplorerLayout/GenresExplorerLayout'
import Hyperlink from '@/components/shared/Hyperlink'
import Text from '@/components/shared/Text'

const GenresExplorer = (): JSX.Element => {
  const { genresNames } = useParams()

  return (
    <div className="container flex flex-col flex-1 justify-center">
      <div className="flex mb-16">
        <div className="grow">
          <Text variant="h1">Genres Explorer</Text>
        </div>
        <Hyperlink
          className="flex items-center gap-x-2 h-[25px] text-sm bg-gray-200 text-black dark:bg-gray-800 dark:text-white py-1 px-3 rounded-[6px] hover:no-underline hover:bg-gray-300 dark:hover:bg-gray-700"
          href="/genres"
        >
          All Genres
        </Hyperlink>
      </div>

      <GenresExplorerLayout genresNames={genresNames ?? ''} />
    </div>
  )
}

export default GenresExplorer
