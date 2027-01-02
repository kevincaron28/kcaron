# Vendored builds

`goldcandle/` is the GoldCandle web app, built from `kevincaron28/Trading-Wow` and published at
`https://kcaron.top/goldcandle/app/`. Current copy: Trading-Wow `main` at `42060f6` (1.10.0: 7-day price changes, one change for a whole watchlist, Grix in the app, rank prices in Level up).

Item links: `https://kcaron.top/goldcandle/app/?house=<house id>&item=<item id>` (for example `?house=113&item=22457`).
Opening such a link goes straight to that item's chart on that auction house.

To update: run `npm run build` in the Trading-Wow repo, then `node scripts/sync-goldcandle.mjs <Trading-Wow>/dist`,
`npm test`, and commit.
