# 🎵 VibeStream — Emotion-Based Telugu Music Player

A premium AI-powered web application that detects your facial emotions in real time using deep learning and automatically plays Telugu songs from Spotify that match your mood.

![Tech Stack](https://img.shields.io/badge/React-19-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8) ![TensorFlow.js](https://img.shields.io/badge/face--api.js-0.22-orange) ![Spotify](https://img.shields.io/badge/Spotify-Web%20SDK-1db954)

---

## ✨ Features

- **Real-time Emotion Detection** — Uses webcam + face-api.js (FER2013-based) to classify 7 emotions: Happy, Sad, Angry, Fear, Disgust, Surprise, Neutral
- **Spotify Integration** — Full Spotify Web Playback SDK with auto-play, shuffle, and seamless song transitions
- **Telugu Music Mapping** — Each emotion maps to curated Telugu playlist searches (happy → upbeat, sad → emotional, etc.)
- **Auto Song Switching** — Detects emotion every 2 seconds; switches playlists when the current track has ≤10 seconds remaining
- **Premium UI** — Glassmorphism, Framer Motion animations, floating gradient orbs, animated audio visualizer
- **Dark/Light Theme** — Animated toggle with localStorage persistence
- **Emotion History** — Visual timeline graph of detected emotions with confidence bars
- **Confidence Display** — Top 3 detected emotions with live confidence percentages
- **Responsive Design** — Works on desktop and mobile

---

## 📋 Prerequisites

1. **Node.js** v18+ installed ([download](https://nodejs.org/))
2. **Spotify Premium Account** (required for Web Playback SDK)
3. **Spotify Developer App** (free to create)
4. **Webcam** connected to your computer

---

## 🚀 Setup Instructions

### Step 1: Create a Spotify Developer App

1. Go to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click **Create App**
4. Fill in:
   - **App Name**: VibeStream
   - **App Description**: Emotion-based music player
   - **Redirect URI**: `http://localhost:5000/callback`
   - **APIs used**: Check **Web API** and **Web Playback SDK**
5. Click **Save**
6. Go to **Settings** and copy your **Client ID** and **Client Secret**

### Step 2: Configure Environment Variables

Open `backend/.env` and paste your credentials:

```env
PORT=5000
SPOTIFY_CLIENT_ID=paste_your_client_id_here
SPOTIFY_CLIENT_SECRET=paste_your_client_secret_here
SPOTIFY_REDIRECT_URI=http://localhost:5000/callback
FRONTEND_URI=http://localhost:5173
```

### Step 3: Install Dependencies

Open **two terminal windows**.

**Terminal 1 — Backend:**
```bash
cd backend
npm install
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
```

### Step 4: Run the Application

**Terminal 1 — Start Backend:**
```bash
cd backend
npm start
```
You should see: `✅ Server running on http://localhost:5000`

**Terminal 2 — Start Frontend:**
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173`

### Step 5: Use the App

1. Open **http://localhost:5173** in your browser (Chrome recommended)
2. Click **Connect with Spotify** and authorize the app
3. **Allow camera access** when prompted
4. 🎉 The AI will detect your emotion and start playing Telugu music!

---

## 🏗 Project Structure

```
emotion-music-player/
├── README.md
├── backend/
│   ├── .env                    # Spotify API credentials
│   ├── package.json
│   └── server.js               # Express server (OAuth + API proxy)
└── frontend/
    ├── index.html              # Entry HTML with Google Fonts
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── models/             # face-api.js model weights
    │       ├── tiny_face_detector_model-*
    │       └── face_expression_model-*
    └── src/
        ├── main.jsx            # React entry point
        ├── index.css           # Design system (glassmorphism, animations)
        ├── App.jsx             # Main app shell
        ├── App.css
        ├── components/
        │   ├── EmotionDetector.jsx    # Webcam + face-api.js emotion detection
        │   ├── SpotifyPlayer.jsx      # Spotify Web Playback SDK player
        │   ├── AudioVisualizer.jsx    # Animated equalizer bars
        │   ├── EmotionHistory.jsx     # Emotion timeline graph
        │   ├── ThemeToggle.jsx        # Light/dark mode toggle
        │   └── ParticleBackground.jsx # Animated floating gradient orbs
        └── utils/
            ├── spotify.js             # Spotify API helpers
            └── emotionConfig.js       # Emotion → color/query/icon mapping
```

---

## 🎭 Emotion → Music Mapping

| Emotion   | Icon | Telugu Music Style            |
|-----------|------|-------------------------------|
| Happy     | 😊   | Upbeat, party, celebration    |
| Sad       | 😢   | Emotional, heart-touching     |
| Angry     | 😤   | Mass, intense, action BGM     |
| Fear      | 😨   | Suspense, thriller BGM        |
| Disgust   | 🤢   | Dramatic, villain songs       |
| Surprise  | 😲   | Energetic, dance, DJ songs    |
| Neutral   | 😐   | Melodious, chill, classical   |

---

## 🛠 Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 19, Vite 8, Tailwind CSS 4  |
| Animation| Framer Motion                     |
| AI/ML    | face-api.js (TensorFlow.js based) |
| Music    | Spotify Web API + Playback SDK    |
| Backend  | Node.js, Express 5                |
| Auth     | Spotify OAuth 2.0 (PKCE)         |

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Camera access denied" | Go to browser settings → Site Settings → Camera → Allow for localhost |
| "Spotify Premium required" | Web Playback SDK needs a Premium account — free accounts can't stream |
| Music doesn't auto-play | Click the play button once; browsers require a user gesture before audio |
| "Failed to load AI models" | Make sure the `public/models/` folder contains the face-api.js weight files |
| CORS errors | Ensure the backend is running on port 5000 and frontend on 5173 |
| Token expired | The app auto-refreshes tokens every 50 min; if issues persist, re-login |

---

## 📄 License

MIT — Free for personal and educational use.
