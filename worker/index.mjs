import { createOwnerResources } from './private-resources.mjs';
import { resources } from './owner-manifest.mjs';
import { french, goldCandleApp, pages } from './routes.mjs';
import { isSupporter, redeem, REMOVE_ADS_PATHS, withoutAds } from './supporter.mjs';

const ownerResources = createOwnerResources({ resources });
const languagePaths = new Map([
  ...pages.flatMap(path => [path, french(path)].map(from => [from, { en: path, fr: french(path) }])),
  ['/creator/', { en: '/', fr: '/fr/' }]
]);

// headers: { site, app } security headers; the GoldCandle web app gets its own.
export function createSite({ site: headers, app: appHeaders }) {
  return { async fetch(request, env) {
    const ownerResponse = await ownerResources(request, env);
    if (ownerResponse) return ownerResponse;

    const url = new URL(request.url);
    // The one form on the site: a supporter code on /remove-ads/ (supporter.mjs).
    const form = request.method === 'POST' && REMOVE_ADS_PATHS.includes(url.pathname);
    if (form) {
      const answer = await redeem(request, env, url.pathname);
      for (const [name, value] of Object.entries(headers)) if (!answer.headers.has(name)) answer.headers.set(name, value);
      return answer;
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    const language = url.searchParams.get('lang');
    if (path === '/support/') return Response.redirect('https://ko-fi.com/wowguilded', 302);
    // GoldCandle's TikTok connect helper runs on the owner's PC: TikTok only returns to this registered https address,
    // so a sign-in marked state=gclocal is passed straight on to the helper's listener on that same PC.
    if (path === '/goldcandle/' && url.searchParams.get('state') === 'gclocal') {
      return Response.redirect('http://localhost:8766/' + url.search, 302);
    }
    // Goblin Ledger became GoldCandle (6 Dec 2026): old pages, item links and the web app keep working, query included.
    const renamed = url.pathname.match(/^(\/fr)?\/goblin-ledger(\/.*)?$/);
    if (renamed) {
      if (url.hostname === 'www.kcaron.top') url.hostname = 'kcaron.top';
      url.pathname = `${renamed[1] ?? ''}/goldcandle${renamed[2] ?? '/'}`;
      return Response.redirect(url.href, 308);
    }
    // GoldCandle is public on Google Play: the old page for its testers leads to the product page.
    const tester = path.match(/^(\/fr)?\/goldcandle\/testers\/$/);
    if (tester) {
      if (url.hostname === 'www.kcaron.top') url.hostname = 'kcaron.top';
      const french = language ? language === 'fr' : Boolean(tester[1]);
      url.pathname = `${french ? '/fr' : ''}/goldcandle/`;
      url.searchParams.delete('lang');
      return Response.redirect(url.href, 308);
    }
    // One web app for both languages: the French address keeps its query (item links) and lands on the same app.
    if (path === '/fr' + goldCandleApp) {
      if (url.hostname === 'www.kcaron.top') url.hostname = 'kcaron.top';
      url.pathname = goldCandleApp;
      return Response.redirect(url.href, 308);
    }
    if (path === '/docs/PRIVACY/') {
      if (url.hostname === 'www.kcaron.top') url.hostname = 'kcaron.top';
      url.pathname = language === 'fr' ? '/fr/privacy/' : '/privacy/';
      url.searchParams.delete('lang');
      return Response.redirect(url.href, 308);
    }
    const destinations = languagePaths.get(path);
    const selected = destinations && (language === 'en' || language === 'fr');
    const legacyCreator = path === '/creator/' || url.pathname === '/creator/index.html';
    if (selected || legacyCreator || url.hostname === 'www.kcaron.top') {
      if (url.hostname === 'www.kcaron.top') url.hostname = 'kcaron.top';
      if (selected || legacyCreator) {
        url.pathname = selected ? destinations[language] : language === 'fr' ? '/fr/' : '/';
        url.searchParams.delete('lang');
      }
      return Response.redirect(url.href, 308);
    }
    if (url.pathname === '/googlefc463a9e1454c920.html') {
      url.pathname = '/googlefc463a9e1454c920.txt';
      return env.ASSETS.fetch(new Request(url, request));
    }
    const app = url.pathname.startsWith(goldCandleApp);
    const asset = !app && isSupporter(request) ? await withoutAds(request, env) : await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    for (const [name, value] of Object.entries(app ? appHeaders : headers)) response.headers.set(name, value);
    // Only the supporter page has a form, and it posts to itself.
    if (REMOVE_ADS_PATHS.includes(path)) {
      response.headers.set('Content-Security-Policy', response.headers.get('Content-Security-Policy').replace("form-action 'none'", "form-action 'self'"));
    }
    if ((url.pathname === '/ads.txt' || url.pathname === '/app-ads.txt') && response.ok) {
      response.headers.set('Content-Type', 'text/plain; charset=utf-8');
    }
    return response;
  } };
}
