import { useEffect } from 'react'

import Hyperlink from '@/components/shared/Hyperlink'
import Text from '@/components/shared/Text'

const DevNotes = () => {
  const sections = [
    { title: 'AI', slug: 'ai' },
    { title: 'Skiley', slug: 'skiley' },
    { title: 'Backend', slug: 'backend' },
    { title: 'Colors', slug: 'colors' },
    { title: 'Library', slug: 'library' },
    { title: 'Duplicate IDs', slug: 'duplicate-ids' },
  ]

  const scrollToId = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })

      window.history.pushState(null, '', `#${id}`)
    }
  }

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1)
      if (hash) {
        setTimeout(() => {
          scrollToId(hash)
        }, 100)
      }
    }

    handleHashChange()

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  return (
    <div className="container p-8 mx-auto max-w-4xl">
      <Text variant="h1" as="h1">
        Dev Notes
      </Text>

      {/* Table of Contents */}
      <nav className="my-8 p-4 bg-gray-900 border border-gray-700">
        <ul className="space-y-2">
          {sections.map((section) => (
            <li key={section.slug}>
              <a
                href={`#${section.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(section.slug)
                }}
                className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Content */}
      <ul className="mt-16 space-y-12">
        <li>
          <Text variant="h3" as="h2" id="ai" className="font-bold pt-10 -mt-10 mb-4">
            AI
          </Text>
          <Text>
            Tech description missing.
          </Text>
        </li>

        <li>
          <Text variant="h3" as="h2" id="skiley" className="font-bold pt-10 -mt-10 mb-4">
            Skiley.net
          </Text>
          <Text>Example to update local JSON (Liked Songs):</Text>
          <ol className="list-decimal pl-5 mt-4 space-y-2">
            <Text as="li">
              Login to{' '}
              <Hyperlink href="https://skiley.net/playlists" external>
                skiley.net
              </Hyperlink>{' '}
              with Spotify account.
            </Text>
            <Text as="li">
              Export playlist data to JSON (
              <pre className="inline-block">Playlists &gt; Liked Songs</pre>, check all options).
            </Text>
            <Text as="li">
              Save to <pre className="inline-block">\public\data\skiley</pre> with a name like{' '}
              <pre className="inline-block">2025-10-02-skiley-liked-songs.json</pre>
            </Text>
            <Text as="li">
              Update <pre className="inline-block">LikedSongs.tsx</pre>
            </Text>
          </ol>
        </li>

        <li>
          <Text variant="h3" as="h2" id="backend" className="font-bold pt-10 -mt-10 mb-4">
            Backend
          </Text>
          <Text>TODO</Text>
        </li>
        <li>
          <Text variant="h3" as="h2" id="colors" className="font-bold pt-10 -mt-10 mb-4">
            Colors
          </Text>
          <ul className="list-disc pl-5 mt-4 space-y-2">
            <Text as="li">
              <span className="text-primary">Green</span> Spotify API content and primary color.
            </Text>
            <Text as="li">
              <span className="text-yellow-genius">Yellow</span> Genius API content.
            </Text>
            <Text as="li">
              <span className="text-orange-discogs">Orange</span> Discogs API content.
            </Text>
            <Text as="li">
              <span className="text-red-500">Red</span> LastFM API content.
            </Text>
            <Text as="li">
              <span className="text-blue-500">Blue</span> User info.
            </Text>
          </ul>
        </li>
        <li>
          <Text variant="h3" as="h2" id="colors" className="font-bold pt-10 -mt-10 mb-4">
            Library
          </Text>
          <ol className="list-decimal pl-5 mt-4 space-y-2">
            <Text as="li">Passos...</Text>
          </ol>
        </li>
        <li>
          <Text variant="h3" as="h2" id="duplicate-ids" className="font-bold pt-10 -mt-10 mb-4">
            Duplicate IDs
          </Text>
          <Text>
            Spotify can have multiple Ids for the same track, for example:{' '}
            <pre className="inline">2U6A1YrSoVjm2aDy67FdZz</pre> and{' '}
            <pre className="inline">454WVpreI1rezNYf492EZx</pre> (Still Corners - Bad Town). The
            final source of truth should be{' '}
            <Hyperlink href="/tracks">skiley's saved tracks</Hyperlink>.
          </Text>
        </li>
      </ul>
    </div>
  )
}

export default DevNotes
