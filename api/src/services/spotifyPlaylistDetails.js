const axios = require('axios')
const { SPOTIFY_API_BASE } = require('../utils/constants-api')

async function fetchPlaylistDetails(playlistId, accessToken) {
  const { data } = await axios.get(`${SPOTIFY_API_BASE}/playlists/${playlistId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  return data
}

module.exports = { fetchPlaylistDetails }
