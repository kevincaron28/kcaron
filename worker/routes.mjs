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
  '/goldcandle/',
  '/goldcandle/recaps/',
  '/trash-pull/',
  '/lantern-deck/',
  '/pied-marin/',
  '/addons/',
  '/about/',
  '/contact/',
  '/articles/',
  ...articleSlugs.map(slug => `/articles/${slug}/`),
  '/privacy/',
  '/goldline/privacy/',
  '/goldcandle/news/terms/',
  '/goldcandle/news/privacy/',
  '/remove-ads/'
];

// Pages that carry no ads (no consent banner, no Google script): short pages, forms of contact, legal text and
// listings. Ads belong only on pages with substantial original text.
export const adFreePages = new Set([
  '/', '/trash-pull/', '/pied-marin/', '/addons/', '/about/', '/contact/', '/articles/', '/privacy/', '/goldline/privacy/', '/goldcandle/news/terms/', '/goldcandle/news/privacy/', '/remove-ads/'
]);
// The AdSense loader goes in the <head> of every indexed page, after /ads-config.js (non-personalised until Accept;
// data-ads="1" only where ads may show, the ad-free pages request none). Google's reviewer never clicks the banner.
export const adLoader = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6948243189424271" crossorigin="anonymous"></script>';
export const adHead = ads => `<script src="/ads-config.js"${ads ? ' data-ads="1"' : ''}></script>\n  ${adLoader}\n`;
// Everything a supporter's page loses: the head scripts and the consent banner.
export const adScripts = /\s*<script src="\/ads-config\.js"[^>]*><\/script>|\s*<script async src="https:\/\/pagead2\.googlesyndication\.com[^>]*><\/script>|<script src="\/consent\.js" defer><\/script>/g;
// Pages kept out of search results and out of the sitemap: thin by design (the supporter page).
export const noindexPages = new Set(['/remove-ads/']);

// The GoldCandle web app (one build for both languages; the app has its own language setting).
// Item links: /goldcandle/app/?house=<house id>&item=<item id>
export const goldCandleApp = '/goldcandle/app/';
// GoldCandle's own link picture (1200 × 630), part of the copied web app: shown when an English
// GoldCandle page is shared. Its words are English, so the French pages keep the site's French picture.
export const goldCandleImage = { src: '/goldcandle/app/og-image.jpg', alt: 'GoldCandle: WoW Forever auction house prices' };

// GoldCandle market recaps (site/recaps.mjs): the hub is a page above; each house's "Today's market" and its weekly and
// monthly recaps are written by the build from the recap data, at /goldcandle/recaps/<house slug>/... Start with the
// house the Discord recaps cover; add a house here once its recaps are worth reading.
export const recapsPath = '/goldcandle/recaps/';
export const recapHouses = [
  { id: 113, slug: 'pvp-horde', region: 'US', label: { en: 'PvP Horde', fr: 'JcJ Horde' } }
];

export const french = path => path === '/' ? '/fr/' : '/fr' + path;
