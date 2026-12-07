# Vendored builds

`goldcandle/` is the GoldCandle web app, built from `kevincaron28/Trading-Wow` and published at
`https://kcaron.top/goldcandle/app/`. Current copy: Trading-Wow `main` at `021c2b5cb9` (1.5.0: Europe, Korea and Taiwan houses, ranked crafts, iPhone home-screen web app with an offline service worker, My trading, gear variants).

Item links: `https://kcaron.top/goldcandle/app/?house=<house id>&item=<item id>` (for example `?house=113&item=22457`).
Opening such a link goes straight to that item's chart on that auction house.

To update: run `npm run build` in the Trading-Wow repo, then `node scripts/sync-goldcandle.mjs <Trading-Wow>/dist`,
`npm test`, and commit.
