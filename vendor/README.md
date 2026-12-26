# Vendored builds

`goldcandle/` is the GoldCandle web app, built from `kevincaron28/Trading-Wow` and published at
`https://kcaron.top/goldcandle/app/`. Current copy: Trading-Wow `claude/release-1.9.0` at `096e8d9` (1.9.0: Level up calculator, Camp and Raid night lists, in-game events, percent alerts, today's show).

Item links: `https://kcaron.top/goldcandle/app/?house=<house id>&item=<item id>` (for example `?house=113&item=22457`).
Opening such a link goes straight to that item's chart on that auction house.

To update: run `npm run build` in the Trading-Wow repo, then `node scripts/sync-goldcandle.mjs <Trading-Wow>/dist`,
`npm test`, and commit.
