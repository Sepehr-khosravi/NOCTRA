# NOCTRA

A music discovery and playback experience powered by the Audius public API.

## Requirements
- Node.js 22.20+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Optional Audius API key
Copy `.env.example` to `.env.local` and add your Audius API key. The key is optional for basic read-only browsing, but recommended for more reliable rate limits. Never add an API secret or bearer token to the browser.

## Features
- Audius-powered trending, latest and track search
- Real audio playback through the browser audio element
- Persistent player queue, favorites and recently played tracks
- Track and artist detail routes
- System / light / dark theme selection
- Responsive sidebar and bottom player

## Notes
Audius catalog availability and stream access are controlled by Audius and the relevant rights holders. Some tracks may be unavailable, gated, or fail to stream depending on region or content status. NOCTRA does not download or store audio.
