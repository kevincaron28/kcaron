import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, privateDecrypt, constants } from 'node:crypto';
import { tiktokConnect } from '../worker/tiktok-connect.mjs';

function kv() {
  const m = new Map();
  return { m, async get(k, t) { const v = m.get(k); return v == null ? null : t === 'json' ? JSON.parse(v) : v; },
           async put(k, v) { m.set(k, v); }, async delete(k) { m.delete(k); } };
}
const id = 'a'.repeat(32);
const go = `https://www.tiktok.com/v2/auth/authorize/?client_key=x&state=gc1-${id}`;
const call = (env, path, init) => tiktokConnect(new Request('https://kcaron.top' + path, init), env);

test('register, open, return, collect: only the workflow can open the code', async () => {
  const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const pub = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  const env = { OWNER_RESOURCES: kv() };
  assert.equal((await call(env, `/goldcandle/connect/${id}/`, { method: 'POST', body: JSON.stringify({ pub, go }) })).status, 201);
  assert.equal((await call(env, `/goldcandle/connect/${id}/`, { method: 'POST', body: JSON.stringify({ pub, go }) })).status, 409);
  const open = await call(env, `/goldcandle/connect/${id}/`);
  assert.equal(open.status, 302); assert.equal(open.headers.get('Location'), go);
  assert.equal((await call(env, `/goldcandle/connect/${id}/answer/`)).status, 202);
  const back = await call(env, `/goldcandle/?code=THE-CODE&state=gc1-${id}`);
  assert.equal(back.status, 200);
  assert.ok(![...env.OWNER_RESOURCES.m.values()].some(v => v.includes('THE-CODE')));
  const answer = await (await call(env, `/goldcandle/connect/${id}/answer/`)).json();
  const code = privateDecrypt({ key: privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(answer.sealed, 'base64')).toString();
  assert.equal(code, 'THE-CODE');
  assert.equal((await call(env, `/goldcandle/connect/${id}/answer/`)).status, 202);
  assert.equal((await call(env, `/goldcandle/connect/${id}/`)).status, 410);
  assert.equal((await call(env, `/goldcandle/?code=again&state=gc1-${id}`)).status, 410);
});

test('refuses other destinations and leaves the rest of the site alone', async () => {
  const env = { OWNER_RESOURCES: kv() };
  const bad = { pub: 'AAAA', go: `https://evil.example/?state=gc1-${id}` };
  assert.equal((await call(env, `/goldcandle/connect/${id}/`, { method: 'POST', body: JSON.stringify(bad) })).status, 400);
  const wrongState = { pub: 'AAAA', go: 'https://www.tiktok.com/v2/auth/authorize/?state=gc1-' + 'b'.repeat(32) };
  assert.equal((await call(env, `/goldcandle/connect/${id}/`, { method: 'POST', body: JSON.stringify(wrongState) })).status, 400);
  assert.equal(await call(env, '/goldcandle/'), null);
  assert.equal(await call(env, '/goldcandle/?state=gclocal&code=1'), null);
  assert.equal(await call(env, '/goldcandle/connect/short/'), null);
});
