require('dotenv').config();
const express = require('express');
const cors = require('cors');
const SpotifyWebApi = require('spotify-web-api-node');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URI || 'http://localhost:5173' }));
app.use(express.json());

const credentials = {
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI,
};

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get login URL
app.get('/login-url', (_req, res) => {
  const spotifyApi = new SpotifyWebApi(credentials);
  const scopes = [
    'streaming',
    'user-read-email',
    'user-read-private',
    'user-library-read',
    'user-library-modify',
    'user-read-playback-state',
    'user-modify-playback-state',
    'user-read-currently-playing',
  ];
  const url = spotifyApi.createAuthorizeURL(scopes);
  res.json({ url });
});

// Exchange code for tokens
app.post('/login', async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'Authorization code is required' });

  try {
    const spotifyApi = new SpotifyWebApi(credentials);
    const data = await spotifyApi.authorizationCodeGrant(code);
    res.json({
      accessToken: data.body.access_token,
      refreshToken: data.body.refresh_token,
      expiresIn: data.body.expires_in,
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(400).json({ error: 'Failed to exchange authorization code' });
  }
});

// Refresh access token
app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ error: 'Refresh token is required' });

  try {
    const spotifyApi = new SpotifyWebApi({ ...credentials, refreshToken });
    const data = await spotifyApi.refreshAccessToken();
    res.json({
      accessToken: data.body.access_token,
      expiresIn: data.body.expires_in,
    });
  } catch (err) {
    console.error('Refresh error:', err.message);
    res.status(400).json({ error: 'Failed to refresh access token' });
  }
});

// OAuth callback — redirect to frontend with code
app.get('/callback', (req, res) => {
  const code = req.query.code;
  const error = req.query.error;
  if (error) {
    return res.redirect(`${process.env.FRONTEND_URI || 'http://localhost:5173'}?error=${error}`);
  }
  res.redirect(`${process.env.FRONTEND_URI || 'http://localhost:5173'}?code=${code}`);
});

// Search for Telugu playlists by emotion query
app.get('/search-playlist', async (req, res) => {
  const { q, token } = req.query;
  if (!q || !token) return res.status(400).json({ error: 'Query and token are required' });

  try {
    const spotifyApi = new SpotifyWebApi();
    spotifyApi.setAccessToken(token);
    const data = await spotifyApi.searchPlaylists(q, { limit: 5, market: 'IN' });
    const playlists = (data.body.playlists.items || []).map(p => ({
      uri: p.uri,
      name: p.name,
      image: p.images?.[0]?.url || null,
      tracks: p.tracks?.total || 0,
    }));
    res.json({ playlists });
  } catch (err) {
    console.error('Search error:', err.message);
    res.status(500).json({ error: 'Failed to search playlists' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n  🎵 VibeStream Backend`);
  console.log(`  ✅ Server running on http://localhost:${PORT}`);
  console.log(`  🔗 Frontend expected at ${process.env.FRONTEND_URI || 'http://localhost:5173'}\n`);
});
