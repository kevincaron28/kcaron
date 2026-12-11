// Supporters see no ads (owner, 4 December 2026: no close button on ads; the plan is Guilded's
// docs/plans/SUPPORTER_REMOVES_ADS.md). kcaron.top has no accounts, so a Ko-fi supporter gets a code that sets a no-ads
// cookie in their browser.
//
// A code is KC-EEEE-RRRR-MMMM-MMMM: the day it ends (day 0 = never ends), a random part and an HMAC of
// both with the secret KCARON_SUPPORTER_SECRET. Nothing is stored: the Worker only checks the HMAC.
// The cookie is not signed on purpose: forging it only hides ads for oneself, like an ad blocker.

import { adScripts } from './routes.mjs';

export const NO_ADS_COOKIE = '__Host-kcaron_noads';
export const REMOVE_ADS_PATHS = ['/remove-ads/', '/fr/remove-ads/'];
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32 characters: no 0, O, 1 or I
const DAY = 86_400_000;
// Browsers keep a cookie 400 days at most.
const MAX_AGE_DAYS = 400;
export const NEVER = 0;

const encode = (number, length) => {
  let out = '';
  for (let i = 0; i < length; i++) {
    out = ALPHABET[number % 32] + out;
    number = Math.floor(number / 32);
  }
  return out;
};
const decode = text => [...text].reduce((total, char) => total * 32 + ALPHABET.indexOf(char), 0);

/** The typed code without case, spaces, dashes or the KC prefix, or null when it cannot be a code. */
export function normalizeCode(input) {
  const bare = String(input).toUpperCase().replace(/[\s-]/g, '').replace(/^KC/, '');
  return bare.length === 16 && [...bare].every(char => ALPHABET.includes(char)) ? bare : null;
}

async function mac(secret, payload) {
  const bytes = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', bytes.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const digest = new Uint8Array(await crypto.subtle.sign('HMAC', key, bytes.encode(`kcaron-noads:${payload}`)));
  // 8 characters, 5 bits each.
  return [...digest.subarray(0, 8)].map(byte => ALPHABET[byte % 32]).join('');
}

/** A new code ending on `until` (a Date), or never (null). `random` is any number below 32^4. */
export async function makeCode(secret, until, random) {
  const payload = encode(until === null ? NEVER : Math.floor(until.getTime() / DAY), 4) + encode(random, 4);
  const code = payload + await mac(secret, payload);
  return `KC-${code.match(/.{4}/g).join('-')}`;
}

/** { until: Date | null } for a good code that has not ended, else null. */
export async function readCode(secret, input, now) {
  const code = normalizeCode(input);
  if (!code) return null;
  const payload = code.slice(0, 8);
  if (await mac(secret, payload) !== code.slice(8)) return null;
  const day = decode(payload.slice(0, 4));
  if (day === NEVER) return { until: null };
  // Good until the end of its last day.
  const until = new Date((day + 1) * DAY);
  return until > now ? { until } : null;
}

export function isSupporter(request) {
  return (request.headers.get('cookie') ?? '').split(';').some(part => part.trim() === `${NO_ADS_COOKIE}=1`);
}

const cookie = (value, seconds) => `${NO_ADS_COOKIE}=${value}; Path=/; Max-Age=${seconds}; Secure; HttpOnly; SameSite=Lax`;

/** The answer to the form on /remove-ads/: always back to the page, at the part that says what happened. */
export async function redeem(request, env, path, now = new Date()) {
  const back = (anchor, setCookie) => new Response(null, {
    status: 303,
    headers: { Location: `${path}#${anchor}`, 'Cache-Control': 'no-store', ...(setCookie ? { 'Set-Cookie': setCookie } : {}) }
  });
  const text = await request.text();
  if (text.length > 500) return back('invalid');
  const form = new URLSearchParams(text);
  if (form.get('action') === 'show') return back('shown', cookie('', 0));
  if (!env.KCARON_SUPPORTER_SECRET) return back('unavailable');
  const found = await readCode(env.KCARON_SUPPORTER_SECRET, form.get('code') ?? '', now);
  if (!found) return back('invalid');
  const days = found.until === null ? MAX_AGE_DAYS : Math.min(MAX_AGE_DAYS, (found.until - now) / DAY);
  return back('removed', cookie('1', Math.ceil(days * 86_400)));
}

/**
 * A page for a supporter: the same HTML without the consent banner and ad script. The request to the static files goes
 * without If-None-Match, and the answer is never stored, so a browser does not reuse the copy that had the ad script.
 */
export async function withoutAds(request, env) {
  const headers = new Headers(request.headers);
  headers.delete('if-none-match');
  headers.delete('if-modified-since');
  const asset = await env.ASSETS.fetch(new Request(request, { headers }));
  if (!(asset.headers.get('content-type') ?? '').startsWith('text/html')) return asset;
  const html = (await asset.text()).replace(adScripts, '');
  const response = new Response(request.method === 'HEAD' ? null : html, asset);
  for (const name of ['etag', 'last-modified', 'content-length']) response.headers.delete(name);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
