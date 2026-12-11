# ANIDUST

A mobile-first anime discovery frontend with AniList metadata and a Cloudflare Workers/D1 starter API.

## Requirements
- Node.js 20+
- npm
- A Cloudflare account for deployment (optional for local development)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Deploy frontend to Cloudflare Pages
1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Deploy. Add your custom domain in the Pages project settings.

## Deploy API
1. Install Wrangler: `npm install -g wrangler`
2. Create a D1 database: `wrangler d1 create anidust-db`
3. Copy the returned database ID into `wrangler.toml`.
4. Apply schema: `wrangler d1 execute anidust-db --remote --file=worker/schema.sql`
5. Deploy worker: `wrangler deploy`

Set `VITE_API_BASE` to your deployed Worker URL if the frontend calls the API from another origin.

## Current capabilities
- Responsive AnimeSalt-inspired dark UI
- AniList-powered popular anime catalogue and search
- Anime details pages
- Genre filters
- Browser-local watchlist (localStorage)
- Cloudflare Worker API health and starter D1 watchlist endpoints

## Important scope notes
- AniList provides metadata, not episode video files.
- No pirated streams, scraped player sources, or unauthorized episode downloads are included.
- Add playback only for video content you own or are licensed/authorized to distribute.
- Authentication is not yet enabled. Do not treat the starter watchlist API as private user storage until authentication and per-user authorization are implemented.
- Demo poster fallbacks may be stale; live AniList results replace them when the API is reachable.
