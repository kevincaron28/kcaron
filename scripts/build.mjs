import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { layout, renderPage } from '../site/pages.mjs';
import { loadRecaps, recapPages, renderHub, useLayout } from '../site/recaps.mjs';
import { appHeaders, publicHeaders } from '../site/headers.mjs';
import { origin } from '../site/content.mjs';
import { french, goldCandleApp, noindexPages, pages, recapsPath } from '../worker/routes.mjs';

// GoldCandle recaps: from data.kcaron.top, or from a local copy with --recaps <dir> (the tests use test/fixtures/recaps).
// A failed download stops the build, so Cloudflare keeps the last good deploy.
const recapsAt = process.argv.indexOf('--recaps');
const recaps = await loadRecaps(recapsAt > 0 ? { dir: process.argv[recapsAt + 1] } : {});
useLayout(layout);

const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
await cp(new URL('../worker/', import.meta.url), new URL('_worker.js/', output), { recursive: true });
// The GoldCandle web app, built in the wow-trading repo and copied in by scripts/sync-goldcandle.mjs.
await cp(new URL('../vendor/goldcandle/', import.meta.url), new URL(goldCandleApp.slice(1), output), { recursive: true });

const consent = await readFile(new URL('consent.js', output), 'utf8');
const headers = { site: publicHeaders(consent), app: appHeaders() };
await writeFile(new URL('_worker.js/index.js', output), `import { createSite } from './index.mjs';\nexport default createSite(${JSON.stringify(headers, null, 2)});\n`);

for (const path of pages) {
  for (const lang of ['en', 'fr']) {
    const file = new URL((lang === 'fr' ? french(path) : path).slice(1) + 'index.html', output);
    await mkdir(new URL('.', file), { recursive: true });
    await writeFile(file, path === recapsPath ? renderHub(recaps, lang) : renderPage(path, lang));
  }
}
const recapList = recapPages(recaps);
for (const { path, render } of recapList) {
  for (const lang of ['en', 'fr']) {
    const file = new URL((lang === 'fr' ? french(path) : path).slice(1) + 'index.html', output);
    await mkdir(new URL('.', file), { recursive: true });
    await writeFile(file, render(lang));
  }
}

// Only pages worth indexing: not the tester how-to sheet and not the web app (a tool without text of its own).
const day = seconds => new Date(seconds * 1000).toISOString().slice(0, 10);
const urls = [
  ...pages.filter(path => !noindexPages.has(path)).flatMap(path => [path, french(path)]).map(path =>
    path === recapsPath || path === french(recapsPath) ? `  <url><loc>${origin}${path}</loc><lastmod>${day(recaps.houses[0].daily[0].end)}</lastmod></url>` : `  <url><loc>${origin}${path}</loc></url>`),
  ...recapList.flatMap(({ path, lastmod }) => [path, french(path)].map(url => `  <url><loc>${origin}${url}</loc><lastmod>${day(lastmod)}</lastmod></url>`))
];
await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
