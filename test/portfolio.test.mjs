import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import worker from '../dist/_worker.js/index.js';
import { articles } from '../site/articles.mjs';
import { products } from '../site/products.mjs';
import { adFreePages, adLoader, articleSlugs, french, noindexPages, pages } from '../worker/routes.mjs';

const dist = new URL('../dist/', import.meta.url);
const routes = pages.flatMap(path => [[path, 'en-CA', french(path)], [french(path), 'fr-CA', path]]);

test('all published pages resolve assets, links, section anchors and their translated counterpart', async () => {
  for (const [path, lang, alternate] of routes) {
    const html = await page(path);
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.equal((html.match(/<h1>/g) ?? []).length, 1);
    assert.ok(html.includes(`rel="canonical" href="https://kcaron.top${path}"`));
    assert.ok(html.includes(`href="https://kcaron.top${alternate}"`));
    assert.doesNotMatch(html, /\{\{GUILDED_VERSION\}\}|guilded\.kcaron\.top/);
    const english = path.replace(/^\/fr\//, '/');
    // The AdSense loader is in the <head> of every indexed page, so Google's reviewer finds it without a click.
    if (noindexPages.has(english)) assert.doesNotMatch(html, /<script/, path);
    else assert.ok(html.split('</head>')[0].includes(adLoader), path);
    if (adFreePages.has(english)) {
      assert.doesNotMatch(html, /consent\.js|data-ads="1"/, path);
    } else {
      assert.ok(html.includes('<script src="/ads-config.js" data-ads="1"></script>'), path);
      assert.ok(html.includes('<script src="/consent.js" defer></script>'), path);
    }

    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (!value.startsWith('/') && !value.startsWith('#')) continue;
      const [target, anchor] = value.split('#');
      const file = target || path;
      if (anchor) assert.ok((await page(file)).includes(`id="${anchor}"`), value);
      else if (file.endsWith('/')) await page(file);
      else await access(new URL(file.slice(1), dist));
    }
  }
  for (const lang of ['en', 'fr']) {
    const html = await page(lang === 'fr' ? '/fr/addons/' : '/addons/');
    assert.equal((html.match(/https:\/\/www\.curseforge\.com\/wow\/addons\//g) ?? []).length, 11);
    assert.ok(html.includes('https://www.curseforge.com/wow/addons/guilded-duels'));
    assert.doesNotMatch(html, /badge-coming/);
  }
});

test('every page has the social preview in its language and the touch icon, and the home index shows every product icon', async () => {
  for (const [path, lang] of routes) {
    const html = await page(path);
    // GoldCandle's English pages show GoldCandle's own picture.
    const image = lang === 'fr-CA' ? 'assets/social-fr.png' : path === '/goldcandle/' || path.startsWith('/goldcandle/recaps/') ? 'goldcandle/app/og-image.jpg' : 'assets/social.png';
    assert.ok(html.includes(`<meta property="og:image" content="https://kcaron.top/${image}">`), path);
    assert.match(html, /<meta property="og:image:alt" content="[^"]+">/);
    assert.ok(html.includes('<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">'));
  }
  for (const file of ['social.png', 'social-fr.png', 'favicon.png', 'apple-touch-icon.png']) await access(new URL(`assets/${file}`, dist));
  // The home index shows each product's own icon (Lantern Deck and Pied Marin used to show a letter).
  for (const home of ['/', '/fr/']) {
    const rows = (await page(home)).match(/<a class="index-row[\s\S]*?<\/a>/g) ?? [];
    assert.equal(rows.length, 7);
    for (const row of rows) assert.match(row, /<img src="\/assets\//, row.slice(0, 80));
  }
});

test('legacy URLs and www redirect to their canonical page', async () => {
  const cases = [
    ['https://kcaron.top/?lang=fr&ref=discord', 'https://kcaron.top/fr/?ref=discord'],
    ['https://kcaron.top/creator/?lang=fr', 'https://kcaron.top/fr/'],
    ['https://kcaron.top/creator/index.html', 'https://kcaron.top/'],
    ['https://www.kcaron.top/?lang=fr', 'https://kcaron.top/fr/'],
    ['https://kcaron.top/fr/addons/?lang=en', 'https://kcaron.top/addons/'],
    ['https://kcaron.top/guilded/?lang=fr', 'https://kcaron.top/fr/guilded/'],
    // GoldCandle's tester page (the app is public since December 2026).
    ['https://kcaron.top/goldcandle/testers/', 'https://kcaron.top/goldcandle/'],
    ['https://kcaron.top/fr/goldcandle/testers', 'https://kcaron.top/fr/goldcandle/'],
    ['https://kcaron.top/fr/goldcandle/testers/?lang=en', 'https://kcaron.top/goldcandle/'],
    ['https://kcaron.top/fr/goldcandle/app/?house=113&item=22457', 'https://kcaron.top/goldcandle/app/?house=113&item=22457'],
    // Goblin Ledger's old addresses (renamed GoldCandle, 6 Dec 2026).
    ['https://kcaron.top/goblin-ledger/', 'https://kcaron.top/goldcandle/'],
    ['https://kcaron.top/goblin-ledger', 'https://kcaron.top/goldcandle/'],
    ['https://kcaron.top/fr/goblin-ledger/testers/', 'https://kcaron.top/fr/goldcandle/testers/'],
    ['https://www.kcaron.top/goblin-ledger/app/?house=113&item=22457', 'https://kcaron.top/goldcandle/app/?house=113&item=22457'],
    ['https://kcaron.top/goblin-ledger/app/assets/main.js', 'https://kcaron.top/goldcandle/app/assets/main.js']
  ];
  for (const [from, to] of cases) {
    const response = await worker.fetch(new Request(from), {});
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('location'), to);
  }
  assert.equal((await worker.fetch(new Request('https://kcaron.top/support/'), {})).headers.get('location'), 'https://ko-fi.com/wowguilded');
  assert.equal((await worker.fetch(new Request('https://www.kcaron.top/support'), {})).status, 302);
  // The TikTok connect helper's sign-in goes back to the helper on the same PC; other visits to /goldcandle/ do not.
  const helper = await worker.fetch(new Request('https://kcaron.top/goldcandle/?code=abc&scopes=video.upload&state=gclocal'), {});
  assert.equal(helper.status, 302);
  assert.equal(helper.headers.get('location'), 'http://localhost:8766/?code=abc&scopes=video.upload&state=gclocal');
  assert.notEqual((await worker.fetch(new Request('https://kcaron.top/goldcandle/?state=gc'), { ASSETS: { fetch: async () => new Response('page') } })).status, 302);
});

test('consent script only saves the choice; ads-config keeps ads non-personalised until Accept', async () => {
  const consent = await readFile(new URL('consent.js', dist), 'utf8');
  const config = await readFile(new URL('ads-config.js', dist), 'utf8');
  const ads = await readFile(new URL('ads.txt', dist), 'utf8');
  assert.equal(ads.trim(), 'google.com, pub-6948243189424271, DIRECT, f08c47fec0942fa0');
  // AdMob reads this one for the GoldCandle Android app (the website on its Play listing).
  assert.equal(await readFile(new URL('app-ads.txt', dist), 'utf8'), ads);
  for (const [lang, button, saved] of [['en', 'Accept', 'accept'], ['fr', 'Accepter', 'accept'], ['en', 'Decline', 'decline'], ['fr', 'Refuser', 'decline']]) {
    const nodes = [];
    const element = tag => ({
      tag, children: [], appendChild(child) { this.children.push(child); child.parentNode = this; },
      removeChild(child) { this.children = this.children.filter(node => node !== child); },
      setAttribute() {}, addEventListener(event, handler) { this[event] = handler; }
    });
    const document = {
      documentElement: { lang }, readyState: 'complete', head: element('head'), body: element('body'),
      createElement(tag) { const node = element(tag); nodes.push(node); return node; },
      querySelector: () => null, getElementById: id => nodes.find(node => node.id === id)
    };
    const storage = new Map();
    let reloads = 0;
    const window = { localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }, location: { reload: () => reloads++ } };
    runInNewContext(consent, { document, window });
    const learn = new URL(nodes.find(node => node.tag === 'a').href, 'https://kcaron.top');
    // "Learn more" goes straight to the privacy page in the banner's language, at the advertising section.
    assert.equal(learn.pathname, lang === 'fr' ? '/fr/privacy/' : '/privacy/');
    assert.ok((await page(learn.pathname)).includes(`id="${decodeURIComponent(learn.hash.slice(1))}"`));
    nodes.find(node => node.tag === 'button' && node.textContent === button).click();
    // The loader is already in <head>: the banner never adds a script, and only a switch to Accept reloads.
    assert.equal(nodes.filter(node => node.tag === 'script').length, 0);
    assert.equal(storage.get('kcaron_ad_consent'), saved);
    assert.equal(reloads, saved === 'accept' ? 1 : 0);
  }
  for (const [choice, ads, personalised, paused] of [[undefined, true, false, false], ['decline', true, false, false], ['accept', true, true, false], ['accept', false, true, true]]) {
    const window = { localStorage: { getItem: () => choice } };
    const document = { currentScript: { getAttribute: name => (name === 'data-ads' && ads ? '1' : null) } };
    runInNewContext(config, { window, document });
    assert.equal(window.adsbygoogle.requestNonPersonalizedAds, personalised ? undefined : 1);
    assert.equal(window.adsbygoogle.pauseAdRequests, paused ? 1 : undefined);
  }
});

test('public assets and exact Search Console verification filename are forwarded', async () => {
  const env = { ASSETS: { fetch: request => new Response(new URL(request.url).pathname) } };
  const response = await worker.fetch(new Request('https://kcaron.top/'), env);
  assert.equal(await response.text(), '/');
  const verification = await worker.fetch(new Request('https://kcaron.top/googlefc463a9e1454c920.html'), env);
  assert.equal(await verification.text(), '/googlefc463a9e1454c920.txt');
});

test('the deployed Pages entrypoint sends ad-compatible security headers and plain-text ads.txt', async () => {
  const env = { ASSETS: { fetch: () => new Response('asset') } };
  const home = await worker.fetch(new Request('https://kcaron.pages.dev/'), env);
  const policy = home.headers.get('Content-Security-Policy');
  assert.match(policy, /script-src 'self' https:\/\/pagead2\.googlesyndication\.com/);
  assert.match(policy, /style-src 'self' 'sha256-[A-Za-z0-9+/]+='/);
  assert.match(policy, /frame-src https:\/\/googleads\.g\.doubleclick\.net/);
  assert.equal(home.headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains');
  const ads = await worker.fetch(new Request('https://kcaron.pages.dev/ads.txt'), env);
  assert.equal(ads.headers.get('Content-Type'), 'text/plain; charset=utf-8');
  const appAds = await worker.fetch(new Request('https://kcaron.pages.dev/app-ads.txt'), env);
  assert.equal(appAds.headers.get('Content-Type'), 'text/plain; charset=utf-8');
});

test('owner requests fail closed before static assets or private storage are read', async () => {
  const env = {
    OWNER_ACCESS_ISSUER: 'https://example-team.cloudflareaccess.com',
    OWNER_ACCESS_AUD: 'a'.repeat(64),
    OWNER_EMAIL: 'owner@example.com',
    OWNER_RESOURCES: { get: () => assert.fail('Private storage was read') },
    ASSETS: { fetch: () => assert.fail('Owner route reached static assets') }
  };
  for (const path of ['/owner', '/owner/', '/owner/downloads/approved-brand-kit-v2.zip']) {
    const denied = await worker.fetch(new Request(`https://kcaron.top${path}`), env);
    assert.equal(denied.status, 401);
    assert.match(denied.headers.get('cache-control'), /no-store/);
    assert.equal((await worker.fetch(new Request(`https://www.kcaron.top${path}`), env)).status, 404);
    assert.equal((await worker.fetch(new Request(`https://kcaron.top${path}`), { ...env, OWNER_ACCESS_AUD: '' })).status, 503);
  }
});

test('every product has its own page in both languages, with real screenshots and guides', async () => {
  for (const slug of ['guilded', 'cardstead', 'goldcandle', 'trash-pull', 'lantern-deck', 'pied-marin']) {
    for (const path of [`/${slug}/`, `/fr/${slug}/`]) {
      const html = await page(path);
      assert.ok(html.includes('id="features"') && html.includes('id="guides"'), path);
      assert.match(html, /<img src="\/assets\/products\/[^"]+\.webp"/, path);
    }
  }
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
  for (const [path] of routes) {
    const listed = sitemap.includes(`<loc>https://kcaron.top${path}</loc>`);
    assert.equal(listed, !noindexPages.has(path.replace(/^\/fr\//, '/')), path);
  }
  assert.ok(!sitemap.includes('/goldcandle/app/'));
});

test('thin pages are noindex, the web app is noindex, and ads load only on pages with substantial text', async () => {
  for (const [path] of routes) {
    const html = await page(path);
    const english = path.replace(/^\/fr\//, '/');
    assert.equal(html.includes('<meta name="robots" content="noindex,follow">'), noindexPages.has(english), path);
    const words = html.match(/<main[\s\S]*<\/main>/)[0].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    // The ad script (loaded by consent.js) belongs only on pages with several hundred words of text.
    if (!adFreePages.has(english)) assert.ok(words >= 350, `${path} has ${words} words`);
    if (english.startsWith('/articles/') && english !== '/articles/') assert.ok(words >= 550, `${path} has ${words} words`);
    assert.match(html, /<meta name="google-adsense-account" content="ca-pub-6948243189424271">/);
    for (const link of ['/about/', '/contact/', '/privacy/']) assert.ok(html.includes(`href="${path.startsWith('/fr/') ? '/fr' : ''}${link}"`), `${path} links ${link}`);
  }
  const env = { ASSETS: { fetch: () => new Response('asset') } };
  const app = await worker.fetch(new Request('https://kcaron.top/goldcandle/app/'), env);
  assert.equal(app.headers.get('X-Robots-Tag'), 'noindex');
});

test('every article exists in both languages, matches the route list and links a real product', async () => {
  assert.deepEqual(articles.map(item => item.slug), articleSlugs);
  const slugs = new Set(['guilded', 'cardstead', 'goldcandle', 'trash-pull', 'lantern-deck', 'pied-marin']);
  for (const item of articles) {
    assert.ok(slugs.has(item.related), item.slug);
    for (const lang of ['en', 'fr']) assert.ok(item[lang].title && item[lang].intro && item[lang].sections.length >= 5, `${item.slug} ${lang}`);
  }
});

test('privacy, robots and ads.txt satisfy the AdSense publisher requirements', async () => {
  for (const path of ['/privacy/', '/fr/privacy/']) {
    const html = await page(path);
    assert.match(html, /cookies|témoins/i);
    assert.match(html, /Google AdSense/);
    assert.ok(html.includes('https://adssettings.google.com'), path);
    assert.ok(html.includes('https://www.aboutads.info'), path);
  }
  const robots = await readFile(new URL('robots.txt', dist), 'utf8');
  assert.match(robots, /User-agent: Mediapartners-Google\s+Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/kcaron\.top\/sitemap\.xml/);
  assert.doesNotMatch(robots, /Disallow: \/\s*$/m);
  const env = { ASSETS: { fetch: () => new Response('google.com, pub-6948243189424271, DIRECT, f08c47fec0942fa0') } };
  const ads = await worker.fetch(new Request('https://kcaron.top/ads.txt'), env);
  assert.equal(ads.status, 200);
  assert.match(await ads.text(), /pub-6948243189424271, DIRECT, f08c47fec0942fa0/);
});

test('the three public Android apps link Google Play, and no page sends people to a closed test', async () => {
  for (const [path] of routes) {
    const html = await page(path);
    assert.doesNotMatch(html, /play\.google\.com\/apps\/testing|testers-community|Closed testing|Test fermé|badge-testing|\/goldcandle\/testers\//i, path);
  }
  for (const [slug, id] of [['guilded', 'guilded'], ['cardstead', 'cardstudio'], ['goldcandle', 'goldline']]) {
    assert.equal(products.find(product => product.slug === slug).statuses.find(([, name]) => name.en === 'Android app')[0], 'live');
    for (const base of ['', '/fr']) assert.ok((await page(`${base}/${slug}/`)).includes(`https://play.google.com/store/apps/details?id=top.kcaron.${id}`), slug);
  }
});

test('GoldCandle Android production is live and Google Play is the primary CTA', () => {
  const product = products.find(({ slug }) => slug === 'goldcandle');
  assert.ok(product);
  assert.equal(product.statuses.find(([, name]) => name.en === 'Android app')[0], 'live');
  assert.equal(product.links.find(({ primary }) => primary).href, 'https://play.google.com/store/apps/details?id=top.kcaron.goldline');
  assert.ok(product.links.some(({ href }) => href === '/goldcandle/app/'));
});

test('Trash Pull links its Google Play sign-up from the home page, and never says it can be played before it opens', async () => {
  const play = 'https://play.google.com/store/apps/details?id=top.kcaron.trashpull';
  for (const [home, own, date] of [['/', '/trash-pull/', 'January 7'], ['/fr/', '/fr/trash-pull/', '7 janvier']]) {
    for (const path of [home, own]) {
      const html = await page(path);
      assert.ok(html.includes(`href="${play}"`) && html.includes(date), path);
    }
    assert.match(await page(own), /badge-coming/);
    assert.doesNotMatch(await page(own), /badge-live/);
  }
});

test('the GoldCandle web app is published with its own security headers', async () => {
  const app = await readFile(new URL('goldcandle/app/index.html', dist), 'utf8');
  for (const [, asset] of app.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) await access(new URL('goldcandle/app/' + asset, dist));
  const env = { ASSETS: { fetch: () => new Response('asset') } };
  const response = await worker.fetch(new Request('https://kcaron.top/goldcandle/app/?house=113&item=22457'), env);
  const policy = response.headers.get('Content-Security-Policy');
  // Its show page plays episodes in YouTube's player and shows their pictures.
  assert.match(policy, /frame-src https:\/\/www\.youtube\.com;/);
  assert.match(policy, /img-src [^;]*https:\/\/i\.ytimg\.com/);
  assert.match(policy, /connect-src 'self' https:\/\/data\.kcaron\.top/);
  assert.doesNotMatch(policy, /googlesyndication/);
  const home = await worker.fetch(new Request('https://kcaron.top/goldcandle/'), env);
  assert.match(home.headers.get('Content-Security-Policy'), /googlesyndication/);
});

function page(path) {
  return readFile(new URL(path.slice(1) + 'index.html', dist), 'utf8');
}

test('the GoldCandle privacy page says the Android app shows ads, in both languages', async () => {
  for (const path of ['goldline/privacy/index.html', 'fr/goldline/privacy/index.html']) {
    const html = await readFile(new URL(path, dist), 'utf8');
    assert.match(html, /Google AdMob/);
    assert.doesNotMatch(html, /no advertising and no tracking|ni publicité, ni pistage/);
    // 22 Dec 2026: Remove ads, the 24-hour video and the shows' YouTube player (YouTube API Services) are disclosed.
    assert.match(html, /YouTube API Services|services d’API YouTube/);
    assert.match(html, /youtube\.com\/t\/terms/);
    assert.match(html, /Remove ads|Retirer les publicités/);
  }
});

test('GoldCandle recaps: hub, Today\'s market and one page per weekly and monthly recap, in both languages, with ads and in the sitemap', async () => {
  const { recapHouses, recapsPath } = await import('../worker/routes.mjs');
  const house = recapHouses[0];
  const recapPaths = [`${recapsPath}${house.slug}/today/`, `${recapsPath}${house.slug}/weekly-2026-12-14/`, `${recapsPath}${house.slug}/weekly-2026-12-07/`, `${recapsPath}${house.slug}/monthly-2026-11/`];
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
  for (const path of [recapsPath, ...recapPaths]) {
    for (const [url, lang, alternate] of [[path, 'en-CA', french(path)], [french(path), 'fr-CA', path]]) {
      const html = await page(url);
      assert.match(html, new RegExp(`<html lang="${lang}">`));
      assert.equal((html.match(/<h1>/g) ?? []).length, 1, url);
      assert.ok(html.includes(`rel="canonical" href="https://kcaron.top${url}"`), url);
      assert.ok(html.includes(`href="https://kcaron.top${alternate}"`), url);
      assert.ok(html.includes('<script src="/ads-config.js" data-ads="1"></script>'), url);
      assert.ok(html.includes('<script src="/consent.js" defer></script>'), url);
      assert.doesNotMatch(html, /noindex/, url);
      // No inline style: the site's CSP allows none.
      assert.doesNotMatch(html, /\sstyle=/, url);
      const words = html.match(/<main[\s\S]*<\/main>/)[0].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      assert.ok(words >= 350, `${url} has ${words} words`);
      assert.ok(sitemap.includes(`<loc>https://kcaron.top${url}</loc>`), url);
      for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (!value.startsWith('/') || value.startsWith('/goldcandle/app/')) continue;
        const target = value.split('#')[0];
        if (target.endsWith('/')) await page(target);
        else await access(new URL(target.slice(1), dist));
      }
    }
  }
  const weekly = await page(`${recapsPath}${house.slug}/weekly-2026-12-14/`);
  // The checked take (recap-text), the numbers' own summary, the days of the week and the item links to the web app.
  assert.match(weekly, /class="recap-take"><p>The first raid week/);
  assert.match(weekly, /The GoldCandle 100 fell 20%/);
  assert.match(weekly, /id="recap-days"/);
  assert.match(weekly, /href="\/goldcandle\/app\/\?house=113&amp;item=\d+"/);
  assert.match(weekly, /"@type":"Article"/);
  assert.match(weekly, /<meta property="og:type" content="article">/);
  assert.match(weekly, /Older: /);
  const french_ = await page(french(`${recapsPath}${house.slug}/weekly-2026-12-14/`));
  assert.match(french_, /Le GoldCandle 100 a baissé de 20 %/);
  // A recap without a take shows only the summary; Today's market flags what is worth a look.
  assert.doesNotMatch(await page(`${recapsPath}${house.slug}/weekly-2026-12-07/`), /recap-take/);
  assert.match(await page(`${recapsPath}${house.slug}/today/`), /id="recap-watch"[\s\S]*?<li>/);
  // No page for single days: they live in Today's market and in the weekly pages.
  assert.ok(!sitemap.includes('/daily-'));
  const hub = await page(recapsPath);
  assert.ok(hub.includes(`href="${recapsPath}${house.slug}/today/"`));
  assert.ok(hub.includes(`href="${recapsPath}${house.slug}/monthly-2026-11/"`));
  // The weekly economy page of all regions, from reports/weekly/latest.json; GoldCandle's own picture when shared.
  assert.ok(hub.includes('href="https://data.kcaron.top/reports/weekly/2026-12-15.html"'));
  for (const html of [hub, weekly, await page('/goldcandle/')]) assert.ok(html.includes('<meta property="og:image" content="https://kcaron.top/goldcandle/app/og-image.jpg">'));
  assert.ok(french_.includes('/assets/social-fr.png'));
  assert.ok((await page('/articles/auction-house-price-basics/')).includes(`href="${recapsPath}"`));
  assert.ok(!(await page('/articles/running-a-wow-guild/')).includes(`href="${recapsPath}"`));
});

test('GoldCandle recaps say their own hours: the old weeks to Monday 13:00 UTC, the new ones from reset to reset', async () => {
  const { loadRecaps, renderRecap, renderHub, useLayout } = await import('../site/recaps.mjs');
  useLayout((await import('../site/pages.mjs')).layout);
  const data = await loadRecaps({ dir: new URL('./fixtures/recaps', import.meta.url).pathname });
  const house = data.houses[0];
  assert.match(renderRecap(data, house, 'weekly', 0, 'en'), /December 7, 13:00 to December 14, 2026, 13:00 UTC/);
  const reset = Date.UTC(2026, 11, 22, 15) / 1000;
  house.weekly.unshift({ ...house.weekly[0], key: '2026-12-22', start: reset - 7 * 86_400, end: reset });
  assert.match(renderRecap(data, house, 'weekly', 0, 'en'), /December 15, 15:00 to December 22, 2026, 15:00 UTC/);
  assert.match(renderRecap(data, house, 'weekly', 0, 'fr'), /du 15 décembre, 15 h au 22 décembre 2026, 15 h UTC/);
  for (const lang of ['en', 'fr']) assert.doesNotMatch(renderHub(data, lang), /every Monday|week to Monday|chaque lundi|jusqu’au lundi/);
  // No weekly economy page yet: the hub leaves its section out.
  assert.doesNotMatch(renderHub({ ...data, reportUrl: null }, 'en'), /recaps-regions/);
});

test('GoldCandle Market News terms and privacy pages (TikTok and Google app listings) exist in both languages', async () => {
  for (const path of ['goldcandle/news/terms/index.html', 'fr/goldcandle/news/terms/index.html']) {
    const html = await readFile(new URL(path, dist), 'utf8');
    assert.ok(html.includes('https://www.youtube.com/t/terms'), path);
    assert.match(html, /goldcandle\/news\/privacy\//);
  }
  for (const path of ['goldcandle/news/privacy/index.html', 'fr/goldcandle/news/privacy/index.html']) {
    const html = await readFile(new URL(path, dist), 'utf8');
    assert.ok(html.includes('https://security.google.com/settings/security/permissions'), path);
    assert.ok(html.includes('https://policies.google.com/privacy'), path);
  }
});
