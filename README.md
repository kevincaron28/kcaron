# K Caron Projects

> **Working on this site?** One thing is open (January 1, 2027): on January 7, when Trash Pull goes public, change its status and button in `site/products.mjs`.

Source of [kcaron.top](https://kcaron.top/), Kevin Caron's portfolio: the apps, websites and World of Warcraft addons he builds in Québec. English lives at `/` and Québec French at `/fr/`; every page is generated in both languages from the same templates and product data.

## Pages

Listed in `worker/routes.mjs`, which the build, the sitemap and the Worker's `?lang=` redirects all read. Each one also exists under `/fr/`.

| Path | Page |
| --- | --- |
| `/` | Home: featured products (Guilded, Cardstead, GoldCandle, Trash Pull) and the smaller projects |
| `/guilded/` | Guilded: the WoW Forever guild suite (addon, Discord bot, companion and phone app) |
| `/cardstead/` | Cardstead: Pokémon TCG prices in CA$ and drops (beta), web app and Android app |
| `/goldcandle/` | GoldCandle: WoW Forever auction house prices, web and Android |
| `/goldcandle/recaps/` | GoldCandle market recaps: the hub, then per house `<house>/today/` (Today's market, the same address every day) and `<house>/weekly-<day>/`, `<house>/monthly-<month>/` (see "Recaps") |
| `/trash-pull/` | Trash Pull: the Android dungeon game. Sign-ups until it opens on January 7, 2027, then change its status and button (`site/products.mjs`) |
| `/lantern-deck/`, `/pied-marin/` | Lantern Deck (Windows app for streamers) and Pied Marin Fishing (community website) |
| `/addons/` | The WoW addon catalog, with CurseForge links |
| `/about/`, `/contact/` | About Kevin Caron and how to reach him (no ads) |
| `/articles/`, `/articles/<slug>/` | Six general guides (text in `site/articles.mjs`, slugs in `worker/routes.mjs`) |
| `/privacy/` | Site privacy policy, including advertising and cookies |
| `/goldline/privacy/` | GoldCandle privacy policy (the address on its Play listing) |
| `/goldcandle/news/terms/`, `/goldcandle/news/privacy/` | GoldCandle Market News terms and privacy policy (the addresses on the TikTok and Google listings of the GoldCandle Publisher app; text in `site/news-legal.mjs`) |
| `/remove-ads/` | Supporters turn ads off with a code (no ads, not in search results) |

Also served:

- `/goldcandle/app/`: the GoldCandle web app, one build for both languages. It is a copied build in `vendor/goldcandle/` (see `vendor/README.md` to update it) and gets its own Content-Security-Policy, without ads.
- `ads.txt` and `app-ads.txt` (identical; AdMob reads `app-ads.txt` for the Android apps), `robots.txt`, `sitemap.xml`, `404.html` and the Search Console verification file.
- Redirects in `worker/index.mjs`: `?lang=en|fr` to the right page, `www` to the apex, `/creator/` (the old site) to `/`, `/docs/PRIVACY` to `/privacy/`, `/support` to Ko-fi.
- `/owner` and `/owner/*`: owner-only downloads behind Cloudflare Access, with the files in the `OWNER_RESOURCES` KV namespace (`worker/private-resources.mjs`, `worker/owner-manifest.mjs`). Requests without a valid Access token are refused before storage or static files are read.

## Where things are

- `site/products.mjs`: each product's text, screenshots, features, install steps and guides (EN and FR). Addons not on CurseForge yet go in `comingAddons`: they show a Coming soon badge and no download link.
- `site/content.mjs`: site wording and the privacy policies. `site/pages.mjs`: the page templates.
- `site/headers.mjs`: security headers (CSP, HSTS and others) for the site and for the web app.
- `public/`: static files copied as they are: styles (`portfolio.css`), the self-hosted Inter font, screenshots in `public/assets/products/` (real captures, saved as WebP) and `consent.js`.
- Social previews: `public/assets/social.png` (English) and `social-fr.png` (French), 1200 × 630, in the site's paper, ink and vermilion. The favicon and `apple-touch-icon.png` are the KC mark. The Lantern Deck icon was drawn for this site; the Pied Marin icon is the team's crest from piedmarinfishing.com.
- `public/consent.js`: the ad consent banner. Google's AdSense script loads only after **Accept**; nothing loads before a choice or after **Decline**. "Cookie choices" in the footer reopens it. The privacy pages carry no ads and no scripts.

## Build and test

Use Node 24 (`.node-version`). There are no dependencies to install.

```sh
npm run build   # renders every page into dist/, copies public/ and the web app, writes dist/_worker.js/ and sitemap.xml
npm test        # builds, then runs test/portfolio.test.mjs against dist/ and the Worker
```

GitHub Actions runs `npm test` on every pull request (`.github/workflows/test.yml`). To preview, serve `dist/` at the web root; the redirects and headers need the Worker (`npx wrangler pages dev dist`).

## Deploy

The site is a Cloudflare Pages project, `kcaron` (`wrangler.jsonc`), with an advanced-mode Pages Function: the build emits it to `dist/_worker.js/`, and it applies the redirects, the owner gate and the security headers. Cloudflare builds `main` with `npm run build` (output `dist`, Node 24), so merging a pull request into `main` deploys kcaron.top. `main` is protected: changes go through a pull request.

The Pages project needs the `OWNER_RESOURCES` KV binding and the `OWNER_ACCESS_ISSUER`, `OWNER_ACCESS_AUD` and `OWNER_EMAIL` variables, and the Cloudflare Access application must protect both `/owner` and `/owner/*`. Preview hosts reject owner requests.

## Recaps

`site/recaps.mjs` writes the GoldCandle recap pages from the collector's recaps (Trading-Wow `collector/recaps.ts`), read at build time from `https://data.kcaron.top/recap/<house>/`. The houses are `recapHouses` in `worker/routes.mjs` (PvP Horde first). Single days get no page of their own, so Google never sees dozens of near-identical pages: the latest day is Today's market, and each weekly page has the week's days as a section. A week runs from one US weekly reset to the next (Tuesday 15:00 UTC) since December 22, 2026; each page prints its own hours. The hub also links the weekly economy page of all regions when `reports/weekly/latest.json` exists.

- **Written take:** the Post recap workflow in Trading-Wow writes each recap's summary in English and French (`collector/site-text.ts`: the model's text only when it passed the accuracy guard) to that repo's `recap-text` branch, and the build reads it from `raw.githubusercontent.com`. Without it, a page shows only the summary built here from the numbers.
- **Daily rebuild:** the same workflow calls this Pages project's deploy hook (GitHub secret `KCARON_DEPLOY_HOOK` in Trading-Wow) after each recap, so new pages appear without a commit.
- **Builds:** `npm run build` downloads the recaps; if a download fails the build fails and Cloudflare keeps the last deploy. `npm test` builds from the copy in `test/fixtures/recaps/` (`--recaps <dir>`), with no network.

## Supporters see no ads

Ads have no close button (Google's rule); supporters turn them off instead. kcaron.top has no accounts, so a Ko-fi supporter gets a code and types it at `/remove-ads/`. The Worker (`worker/supporter.mjs`) checks the code and sets the cookie `__Host-kcaron_noads`; with that cookie, pages are sent without `consent.js`, so Google is never loaded. Nothing is stored on the server and no card data comes near the site.

Setup, once: in the Cloudflare Pages project `kcaron`, add the secret `KCARON_SUPPORTER_SECRET` (32 or more random characters) and keep a copy. Without it the page answers that codes are not set up.

For each supporter (CA$3 or more on Ko-fi, mentioning kcaron.top: 12 months), make a code with the same secret in your shell and send it to them:

```sh
node scripts/supporter-code.mjs --days 365
```

A code ends on its date wherever it is typed, and can be typed in several browsers. One code cannot be cancelled on its own: changing the secret cancels them all (browsers already without ads stay so until their cookie ends). Guilded's `GLD-` codes belong to guildedwow.com and do not work here.

`guilded.kcaron.top`, `bot.kcaron.top`, `dl.kcaron.top` and `data.kcaron.top` are separate services and are not part of this repo.

## Advertising

AdSense publisher `pub-6948243189424271`. Google requires a certified CMP for personalised AdSense in the EEA, the UK and Switzerland; check the regional settings in AdSense before turning on Auto ads.
