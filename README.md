# MyTradingReviews Demo

Next.js 14 demo for MTR new design. Hardcoded dummy data, fully responsive (mobile, tablet, desktop).

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons
- Google Fonts: Outfit (display) + DM Sans (body)

## Local dev

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → import your repo
3. Framework: Next.js (auto-detected)
4. No env vars needed — all data is hardcoded
5. Click Deploy

That's it. Vercel handles the build automatically.

## Project structure

```
app/
  layout.tsx        # Root layout, fonts
  page.tsx          # Home page
  globals.css       # Global styles + Tailwind

components/
  Navbar.tsx        # Top navigation (desktop + mobile hamburger)
  Hero.tsx          # Hero section with stats card
  FilterBar.tsx     # Filter + sort bar (sticky)
  BrokerCard.tsx    # Individual broker card (desktop + mobile layout)
  BrokerList.tsx    # List wrapper + "See Full Ranking" CTA
  TrustBar.tsx      # Bottom trust indicators
  MobileNav.tsx     # Fixed bottom nav (mobile only)

lib/
  data.ts           # All dummy broker data
```

## Customization

All broker data lives in `lib/data.ts`. Edit the `brokers` array to add/remove/update entries.
