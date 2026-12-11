// Supporters see no ads: the code, the cookie and the pages served with it (worker/supporter.mjs).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import worker from '../dist/_worker.js/index.js';
import { makeCode, NO_ADS_COOKIE, readCode } from '../dist/_worker.js/supporter.mjs';
import { adScripts } from '../dist/_worker.js/routes.mjs';

const secret = 'test-secret-'.repeat(4);
const now = new Date('2026-12-06T12:00:00Z');
const inDays = days => new Date(Date.now() + days * 86_400_000);
const page = path => readFile(new URL(`../dist${path}index.html`, import.meta.url), 'utf8');

const submit = (path, fields, env = { KCARON_SUPPORTER_SECRET: secret }) => worker.fetch(new Request(`https://kcaron.top${path}`, {
  method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fields)
}), env);

test('a code is good until the end of its day, however it is typed, and only with the right secret', async () => {
  const code = await makeCode(secret, new Date('2027-12-06T00:00:00Z'), 12345);
  assert.match(code, /^KC(-[2-9A-HJ-NP-Z]{4}){4}$/);
  for (const typed of [code, code.toLowerCase(), ` ${code.replace(/-/g, ' ')} `, code.slice(3)]) {
    assert.equal((await readCode(secret, typed, now)).until.toISOString(), '2027-12-07T00:00:00.000Z', typed);
  }
  assert.equal(await readCode(secret, code, new Date('2027-12-07T00:00:01Z')), null);
  assert.equal(await readCode('another-secret-'.repeat(3), code, now), null);
  // Changing the end day breaks the check.
  const longer = code.slice(0, 6) + (code[6] === 'Z' ? 'Y' : 'Z') + code.slice(7);
  assert.equal(await readCode(secret, longer, now), null);
  assert.equal(await readCode(secret, 'GLD-ABCD-EFGH-JKLM', now), null);
  assert.deepEqual(await readCode(secret, await makeCode(secret, null, 7), now), { until: null });
});

test('the form sets the no-ads cookie for a good code, in both languages, and never for a bad one', async () => {
  for (const path of ['/remove-ads/', '/fr/remove-ads/']) {
    const good = await submit(path, { code: await makeCode(secret, inDays(30), 1) });
    assert.equal(good.status, 303);
    assert.equal(good.headers.get('location'), `${path}#removed`);
    assert.equal(good.headers.get('cache-control'), 'no-store');
    const cookie = good.headers.get('set-cookie');
    assert.match(cookie, new RegExp(`^${NO_ADS_COOKIE}=1; Path=/; Max-Age=\\d+; Secure; HttpOnly; SameSite=Lax$`));
    const seconds = Number(cookie.match(/Max-Age=(\d+)/)[1]);
    assert.ok(seconds > 29 * 86_400 && seconds <= 31 * 86_400, seconds);
    for (const [fields, anchor, env] of [
      [{ code: 'KC-AAAA-AAAA-AAAA-AAAA' }, 'invalid'],
      [{ code: 'x'.repeat(600) }, 'invalid'],
      [{ code: await makeCode(secret, inDays(-2), 2) }, 'invalid'],
      [{ code: await makeCode(secret, inDays(30), 3) }, 'unavailable', {}]
    ]) {
      const bad = await submit(path, fields, env);
      assert.equal(bad.headers.get('location'), `${path}#${anchor}`);
      assert.equal(bad.headers.get('set-cookie'), null);
    }
    const shown = await submit(path, { action: 'show' });
    assert.equal(shown.headers.get('location'), `${path}#shown`);
    assert.match(shown.headers.get('set-cookie'), /Max-Age=0;/);
  }
  const forever = await submit('/remove-ads/', { code: await makeCode(secret, null, 4) });
  assert.match(forever.headers.get('set-cookie'), new RegExp(`Max-Age=${400 * 86_400};`));
  // Nothing else on the site takes a POST.
  assert.equal((await submit('/privacy/', { code: 'x' })).status, 405);
});

test('a supporter gets the same pages without the ad script, never from the cache; others are unchanged', async () => {
  const html = await page('/guilded/');
  let asked;
  const env = { ASSETS: { fetch: request => { asked = request; return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', etag: '"a"' } }); } } };
  const visit = headers => worker.fetch(new Request('https://kcaron.top/guilded/', { headers }), env);

  const visitor = await visit({});
  assert.match(await visitor.text(), /<script src="\/consent\.js" defer><\/script>/);
  assert.equal(visitor.headers.get('etag'), '"a"');
  assert.match(visitor.headers.get('content-security-policy'), /form-action 'none'/);

  const supporter = await visit({ cookie: `other=1; ${NO_ADS_COOKIE}=1`, 'if-none-match': '"a"' });
  const text = await supporter.text();
  assert.doesNotMatch(text, /<script/);
  assert.equal(text, html.replace(adScripts, ''));
  assert.equal(supporter.headers.get('cache-control'), 'private, no-store');
  assert.equal(supporter.headers.get('etag'), null);
  assert.equal(asked.headers.get('if-none-match'), null);
});

test('the Remove ads page has the form and its messages, no script, and every page links to it', async () => {
  for (const [path, privacy] of [['/remove-ads/', '/privacy/'], ['/fr/remove-ads/', '/fr/privacy/']]) {
    const html = await page(path);
    assert.ok(html.includes(`<form class="code-form" method="post" action="${path}">`));
    for (const id of ['removed', 'shown', 'invalid', 'unavailable']) assert.ok(html.includes(`id="${id}"`), id);
    assert.doesNotMatch(html, /<script/);
    assert.ok((await page(privacy)).includes(NO_ADS_COOKIE), privacy);
    assert.ok((await page(privacy)).includes(`href="${path}"`), path);
    const env = { ASSETS: { fetch: () => new Response(html, { headers: { 'content-type': 'text/html' } }) } };
    const response = await worker.fetch(new Request(`https://kcaron.top${path}`), env);
    assert.match(response.headers.get('content-security-policy'), /form-action 'self'/);
  }
});
