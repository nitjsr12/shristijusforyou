# For Shriti — Long Distance Love Story

A premium, emotional, mobile-first romantic website built with Next.js 15.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customize Everything

Edit **`src/data/site-data.ts`** — all text, photos, songs, locations, and messages live there. No component changes needed.

### Replace Photos

1. Add images to `public/images/`
2. Update paths in `site-data.ts`:
   - `heroData.photo`
   - `beginningData.screenshot`
   - `galleryData.photos`
   - `surpriseData.image`

### Add Music

Place audio files in `public/music/`:
- `background.mp3` — ambient background music
- `surprise.mp3` — surprise section
- `yes-music.mp3` — plays when she says yes
- `our-song.mp3` — custom playlist track

## Features

- Loading screen with animated heart
- Full-screen hero with typewriter text
- Timeline, traits, gallery with lightbox
- Interactive Q&A (saved to localStorage)
- Open When letters
- Long-distance map with animated connection
- Future wishlist, music playlist, surprise reveal
- Final proposal with runaway No button + confetti
- Dark mode, background music toggle, share button, PWA manifest

## Deploy

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js host.

## Note

This site is designed for a **long-distance relationship** — no fake in-person memories. All content focuses on online connection and future dreams.
