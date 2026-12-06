// Guides under /articles/<slug>/; the text is in site/articles.mjs (a test checks both lists match).
export const articleSlugs = [
  'running-a-wow-guild',
  'planning-a-raid-night',
  'reading-pokemon-card-prices',
  'auction-house-price-basics',
  'smoother-live-stream',
  'preparing-for-a-fishing-tournament'
];

// Every published page, by its English path. The French page is the same path under /fr/.
// The build, the sitemap and the Worker's ?lang= redirects all read this list.
export const pages = [
  '/',
  '/guilded/',
  '/cardstead/',
  '/goblin-ledger/',
  '/goblin-ledger/testers/',
  '/lantern-deck/',
  '/pied-marin/',
  '/addons/',
  '/about/',
  '/contact/',
  '/articles/',
  ...articleSlugs.map(slug => `/articles/${slug}/`),
  '/privacy/',
  '/goldline/privacy/',
  '/remove-ads/'
];

// Pages that carry no ads (no consent banner, no Google script): short pages, forms of contact, legal text and
// listings. Ads belong only on pages with substantial original text.
export const adFreePages = new Set([
  '/', '/goblin-ledger/testers/', '/pied-marin/', '/addons/', '/about/', '/contact/', '/articles/', '/privacy/', '/goldline/privacy/', '/remove-ads/'
]);
// Pages kept out of search results and out of the sitemap: thin by design (a how-to-join sheet, the supporter page).
export const noindexPages = new Set(['/goblin-ledger/testers/', '/remove-ads/']);

// The Goblin Ledger web app (one build for both languages; the app has its own language setting).
// Item links: /goblin-ledger/app/?house=<house id>&item=<item id>
export const goblinLedgerApp = '/goblin-ledger/app/';

export const french = path => path === '/' ? '/fr/' : '/fr' + path;
