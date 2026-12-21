const { SPOTIFY_API_BASE } = require('../../utils/constants-api')

const express = require('express')
const router = express.Router()
const axios = require('axios')

const { requireSpotifyAccessToken } = require('../../utils/spotifyAuthMiddleware')

// Middleware para garantir que o token de acesso do Spotify está presente
router.use(requireSpotifyAccessToken)

// Rota para obter informações base do artista: /api/spotify/artists/:artistId
router.get('/:artistId', async (req, res) => {
  const accessToken = req.spotifyAccessToken
  const { artistId } = req.params
  try {
    const response = await axios.get(`${SPOTIFY_API_BASE}/artists/${artistId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    res.json(response.data)
  } catch (error) {
    console.error(
      `[Backend - Artist] Error fetching artist ${artistId} from Spotify API:`,
      error.response ? error.response.data : error.message
    )
    res.status(error.response?.status || 500).json({
      error: `Failed to fetch artist details for ID ${artistId}.`,
      details: error.response ? error.response.data : error.message,
    })
  }
})

// Rota para obter álbuns do artista: /api/spotify/artists/:artistId/albums
router.get('/:artistId/albums', async (req, res) => {
  const accessToken = req.spotifyAccessToken
  const { artistId } = req.params
  const { include_groups, limit, offset, market } = req.query
  try {
    const queryParams = new URLSearchParams()
    if (include_groups) queryParams.append('include_groups', include_groups)
    if (limit) queryParams.append('limit', limit)
    if (offset) queryParams.append('offset', offset)
    if (market) queryParams.append('market', market)
    const queryString = queryParams.toString()

    const spotifyApiUrl = `${SPOTIFY_API_BASE}/artists/${artistId}/albums?${queryString}`
    const spotifyApiResponse = await axios.get(spotifyApiUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    res.json(spotifyApiResponse.data)
  } catch (error) {
    console.error(
      `[Backend - ArtistAlbums] Error fetching albums for artist ${artistId} from Spotify API:`,
      error.response ? error.response.data : error.message
    )
    res.status(error.response?.status || 500).json({
      error: `Failed to fetch albums for artist ID ${artistId}.`,
      details: error.response ? error.response.data : error.message,
    })
  }
})

// Rota para top tracks: /api/spotify/artists/:artistId/top-tracks
router.get('/:artistId/top-tracks', async (req, res) => {
  const accessToken = req.spotifyAccessToken // Já disponível do middleware
  const { artistId } = req.params
  const { market = 'US' } = req.query // Define 'US' como padrão se não for fornecido

  if (!artistId) {
    return res.status(400).json({ error: 'Missing artist ID in request parameters.' })
  }
  if (!accessToken) {
    console.error('No Spotify access token available for top tracks.')
    return res.status(401).json({ error: 'No Spotify access token provided. Please log in.' })
  }
  // Não é necessário verificar 'market' aqui se já tem um default
  // if (!market) { /* ... */ }

  try {
    const spotifyApiUrl = `${SPOTIFY_API_BASE}/artists/${artistId}/top-tracks?market=${market}`

    const spotifyApiResponse = await axios.get(spotifyApiUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })

    // O frontend espera response.data.tracks, então enviar spotifyApiResponse.data está correto
    res.json(spotifyApiResponse.data)
  } catch (error) {
    console.error(
      `[Backend - TopTracks] Erro ao buscar top tracks para artista ${artistId} (market: ${market}) do Spotify API:`,
      error.response ? error.response.data : error.message
    )
    res.status(error.response ? error.response.status : 500).json({
      error: `Failed to fetch top tracks for ID ${artistId} from Spotify.`,
      details: error.response ? error.response.data : error.message,
    })
  }
})

// Ver se user segue certo artista.
router.get('/:artistId/user-follows', async (req, res) => {
  const accessToken = req.spotifyAccessToken
  const { artistId } = req.params

  try {
    const response = await axios.get(`${SPOTIFY_API_BASE}/me/following/contains`, {
      params: {
        type: 'artist',
        ids: artistId,
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    // Spotify returns: [true] or [false]
    res.json({ follows: response.data[0] })
  } catch (error) {
    console.error('[Backend - UserFollowsArtist] Error:', error.response?.data || error.message)

    res.status(error.response?.status || 500).json({
      error: 'Failed to check if user follows artist',
      details: error.response?.data || error.message,
    })
  }
})

// Rota para artistas semelhantes: /api/spotify/artists/:artistId/similar
router.get('/:artistId/similar', async (req, res) => {
  res.status(501).json({ error: 'Similar artists are not implemented for this route.' })
})

module.exports = router
