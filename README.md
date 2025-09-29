# CryptoPulse

A React + Vite + Tailwind app showing crypto markets with a trending feed, searchable coins, and a simple blog. Includes React Router, Context-based state, and CoinGecko API integration.

## Prerequisites
- Node.js 18+ and npm
- Windows PowerShell users: If `npx`/`npm` scripts are blocked by execution policy, prefer running commands via `cmd /c "..."` as shown below.

## Setup (Windows-friendly)
```bash
# From the project root
cmd /c "npm install"

# Start dev server (http://localhost:5173)
cmd /c "npm run dev"
```

If your PowerShell allows running npm scripts normally, you can do:
```bash
npm install
npm run dev
```

## Scripts
- `npm run dev`: Start Vite dev server
- `npm run build`: Type-check and build for production
- `npm run preview`: Preview the production build

## Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Context API for state
- CoinGecko public API

## Project Structure
```
src/
  main.tsx                # App entry; Router mounted here
  ui/
    App.tsx               # Routes + layout shell
    index.css             # Tailwind layers + base styles
    components/
      Navbar.tsx          # Top navigation
  pages/
    HomePage.tsx          # Trending feed + search + favorites
    MarketsPage.tsx       # Markets table (price, cap, 24h change)
    ProfilePage.tsx       # Editable profile using Context
    BlogPage.tsx          # Create/Read blog posts (localStorage)
  services/
    coingecko.ts          # Fetch trending, markets, search
  utils/
    AppContext.tsx        # Context: user, favorites, posts
```

## Environment
No API keys required. CoinGecko endpoints used:
- `/api/v3/search/trending`
- `/api/v3/coins/markets`
- `/api/v3/search`

## Notes
- Mobile-first styling via Tailwind; layout is responsive.
- Local persistence via `localStorage` for profile, favorites, and posts.
- For PowerShell policy issues: See `Get-ExecutionPolicy` and set to allow or use `cmd /c` wrapper as above.
