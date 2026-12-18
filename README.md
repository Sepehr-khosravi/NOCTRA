# NOCTRA

### A Modern Music Streaming Experience

NOCTRA is a modern music discovery and streaming web application built with Next.js, TypeScript, and the Audius API.

Designed with a minimal dark aesthetic and a distinctive red accent, NOCTRA provides an intuitive environment for discovering music, exploring tracks, and managing personal listening queues.

---

## Features

- **Music Discovery** ? Explore trending and recently released tracks.
- **Music Search** ? Find tracks and artists.
- **Audio Playback** ? Stream music using the HTML Audio API.
- **Favorites** ? Save your favorite tracks.
- **Recently Played** ? Keep track of your listening history.
- **Queue Management** ? Manage your upcoming tracks.
- **Theme System** ? Switch between Dark, Light, and System themes.
- **Responsive Design** ? Designed for desktop and mobile devices.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| Zustand | State management |
| Lucide React | Icons |
| Audius API | Music discovery and streaming |
| HTML Audio API | Audio playback |

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd noctra
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
AUDIUS_API_KEY=your_audius_api_key
```

You can obtain an API key through the Audius developer platform.

**Important:** Never commit `.env.local` or expose your API key publicly.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Deployment

NOCTRA can be deployed on [Vercel](https://vercel.com/).

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Add `AUDIUS_API_KEY` under Environment Variables.
4. Deploy the application.

Make sure to test Audius API availability in the production environment.

## Project Structure

```text
noctra/
??? app/
?   ??? api/
?   ?   ??? audius/
?   ??? globals.css
?   ??? layout.tsx
?   ??? page.tsx
??? components/
??? lib/
??? store/
??? public/
??? .env.local
??? package.json
??? README.md
```

*The structure above is a general overview; individual files may vary.*

## Credits

**Designed & Built by Sepehr Khosravi**

---

NOCTRA ? Discover your next favorite sound.
