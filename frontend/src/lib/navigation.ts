import { generatePath } from 'react-router-dom'

const dynamicDestination = (
  label: string,
  path: string,
  parameter: string
) => ({
  label,
  path,
  href: (value: string) =>
    generatePath(path, {
      [parameter]: encodeURIComponent(value),
    }),
})

export const navigation = {
  home: {
    label: 'Home',
    path: '/',
  },

  artists: {
    label: 'Artists',
    path: '/artists',
  },
  followedArtists: {
    label: 'Following',
    path: '/artists/following',
  },
  artist: dynamicDestination(
    'Artist',
    '/artists/:artistId',
    'artistId'
  ),
  artistPerson: dynamicDestination(
    'Band Member',
    '/artists/person/:memberId',
    'memberId'
  ),

  albums: {
    label: 'Albums',
    path: '/albums',
  },
  album: dynamicDestination(
    'Album',
    '/albums/:albumId',
    'albumId'
  ),

  tracks: {
    label: 'Tracks',
    path: '/tracks',
  },
  track: dynamicDestination(
    'Track',
    '/tracks/:trackId',
    'trackId'
  ),
  audioFeatures: {
    label: 'Audio Features',
    path: '/tracks/feature-stats',
  },
  missingTracks: {
    label: 'Missing Tracks',
    path: '/tracks/missing-tracks',
  },

  playlists: {
    label: 'Playlists',
    path: '/playlists',
  },
  playlist: dynamicDestination(
    'Playlist',
    '/playlists/:playlistId',
    'playlistId'
  ),
  favoritePlaylists: {
    label: 'Favorite Playlists',
    path: '/playlists/favorites',
  },
  specialPlaylists: {
    label: 'Special Playlists',
    path: '/playlists/special',
  },
  playlistsByYear: {
    label: 'Playlists by Year',
    path: '/playlists/by-year',
  },
  yourTopSongs: {
    label: 'Your Top Songs',
    path: '/playlists/your-top-songs',
  },
  discoverWeekly: {
    label: 'Discover Weekly',
    path: '/playlists/discover-weekly',
  },
  shazam: {
    label: 'Shazam',
    path: '/playlists/shazam',
  },

  genres: {
    label: 'Genres',
    path: '/genres',
  },
  genresExplorer: dynamicDestination(
    'Genres Explorer',
    '/genres/:genresNames',
    'genresNames'
  ),

  library: {
    label: 'Library',
    path: '/library',
  },
  account: {
    label: 'Account',
    path: '/user',
  },
  technicalNotes: {
    label: 'Technical Notes',
    path: '/dev-notes',
  },
  login: {
    label: 'Login',
    path: '/auth/spotify/login',
  },
} as const