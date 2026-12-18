// GoldCandle TikTok one-click reconnect (no PC helper, nothing copied by hand).
// 1. A GitHub workflow makes a one-time key pair, keeps the private half in its own memory, and registers
//    { pub, go } here under a random id (POST /goldcandle/connect/<id>/). `go` is TikTok's authorize page.
// 2. Kevin opens https://kcaron.top/goldcandle/connect/<id>/ and lands on TikTok; he clicks Authorize.
// 3. TikTok returns to the registered address /goldcandle/?code=...&state=gc1-<id>. The code is sealed here with
//    the workflow's public key at once, so only that workflow can open it; the plain code is never stored.
// 4. The workflow collects the sealed answer (GET /goldcandle/connect/<id>/answer/), which is then deleted.
// Entries live in KV for 30 minutes at most.
const ID = /^[a-f0-9]{32}$/;
const TIKTOK = 'https://www.tiktok.com/v2/auth/authorize/';
const TTL = 1800;
const key = id => `gc-tiktok-connect:${id}`;
const answerKey = id => `gc-tiktok-connect:${id}:answer`;

const page = (title, text, status = 200) => new Response(
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
  `<title>${title}</title><body style="font-family:system-ui,sans-serif;padding:40px;max-width:560px">` +
  `<h2>${title}</h2><p>${text}</p></body>`,
  { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
const json = (body, status = 200) => new Response(JSON.stringify(body),
  { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

function b64(bytes) { let s = ''; for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b); return btoa(s); }
function unb64(text) { return Uint8Array.from(atob(text), c => c.charCodeAt(0)); }

export async function seal(pub, text) {
  const k = await crypto.subtle.importKey('spki', unb64(pub), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  return b64(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, k, new TextEncoder().encode(text)));
}

// Returns a Response for the connect routes, or null for every other request.
export async function tiktokConnect(request, env) {
  const url = new URL(request.url);
  const kv = env.OWNER_RESOURCES;
  const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
  const state = url.searchParams.get('state') || '';

  if (path === '/goldcandle/' && state.startsWith('gc1-') && request.method === 'GET') {
    const id = state.slice(4);
    const entry = ID.test(id) && kv ? await kv.get(key(id), 'json') : null;
    if (!entry) return page('This TikTok link has expired', 'Ask Claude for a new GoldCandle TikTok link.', 410);
    const code = url.searchParams.get('code');
    const answer = code ? { sealed: await seal(entry.pub, code) }
                        : { error: (url.searchParams.get('error') || 'no_code').slice(0, 80) };
    await kv.put(answerKey(id), JSON.stringify(answer), { expirationTtl: 900 });
    await kv.delete(key(id));
    return code ? page('GoldCandle: TikTok is connected', 'All done. You can close this tab.')
                : page('GoldCandle: TikTok did not connect', 'TikTok said no. Ask Claude for a new link to try again.');
  }

  const m = path.match(/^\/goldcandle\/connect\/([a-f0-9]{32})\/(answer\/)?$/);
  if (!m) return null;
  const id = m[1];
  if (!kv) return json({ error: 'storage unavailable' }, 503);
  if (m[2]) {
    if (request.method !== 'GET') return json({ error: 'method' }, 405);
    const answer = await kv.get(answerKey(id), 'json');
    if (!answer) return json({ waiting: true }, 202);
    await kv.delete(answerKey(id));
    return json(answer);
  }
  if (request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
    const ok = body && typeof body.pub === 'string' && body.pub.length < 1200 && /^[A-Za-z0-9+/=]+$/.test(body.pub)
      && typeof body.go === 'string' && body.go.length < 2000 && body.go.startsWith(TIKTOK)
      && new URL(body.go).searchParams.get('state') === `gc1-${id}`;
    if (!ok) return json({ error: 'bad request' }, 400);
    if (await kv.get(key(id))) return json({ error: 'taken' }, 409);
    await kv.put(key(id), JSON.stringify({ pub: body.pub, go: body.go }), { expirationTtl: TTL });
    return json({ ok: true }, 201);
  }
  if (request.method === 'GET' || request.method === 'HEAD') {
    const entry = await kv.get(key(id), 'json');
    if (!entry) return page('This TikTok link has expired', 'Ask Claude for a new GoldCandle TikTok link.', 410);
    return new Response(null, { status: 302, headers: { Location: entry.go, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  }
  return json({ error: 'method' }, 405);
}
