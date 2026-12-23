import Hyperlink from '@/components/shared/Hyperlink'
import LikedSongs from '@/components/Tracks/LikedSongs/LikedSongs'
import PageHeader from '@/components/shared/PageHeader'

const TracksPage = () => {
  return (
    <div className="relative container">
      <PageHeader
        title="Liked Songs"
        breadcrumbs={
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Hyperlink href="/">Home</Hyperlink>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Liked Songs</li>
          </ol>
        }
      />
      <LikedSongs />
    </div>
  )
}

export default TracksPage
