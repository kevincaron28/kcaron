import { createHash } from 'node:crypto';

export function publicHeaders(consent) {
  // Permit the exact inline style created by the unchanged consent script.
  const styleLiteral = consent.match(/css\.textContent = ("[^"\r\n]*");/);
  if (!styleLiteral) throw new Error('Consent style text could not be found');
  const hash = createHash('sha256').update(JSON.parse(styleLiteral[1])).digest('base64');
  const scripts = 'https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.adtrafficquality.google https://www.googletagservices.com https://*.google.com';
  const frames = 'https://googleads.g.doubleclick.net https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google';
  const connections = [...new Set(`${scripts} ${frames}`.split(' '))].join(' ');
  return {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': `default-src 'none'; script-src 'self' ${scripts}; style-src 'self' 'sha256-${hash}'; frame-src ${frames}; connect-src ${connections}; font-src 'self'; img-src 'self' https:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'`
  };
}

// The GoldCandle web app reads prices from data.kcaron.top (GitHub as a backup) and a player's own trading summary
// from the Guilded bot (guilded.kcaron.top, My trading), shows Blizzard's item icons and
// sets styles from script (chart library). Its show page plays GoldCandle's episodes in YouTube's own player. It carries no ads, so Google is not allowed here.
export function appHeaders() {
  return {
    'X-Robots-Tag': 'noindex',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://data.kcaron.top https://guilded.kcaron.top https://raw.githubusercontent.com https://github.com; img-src 'self' data: blob: https://render.worldofwarcraft.com https://i.ytimg.com; frame-src https://www.youtube.com; font-src 'self' data:; manifest-src 'self'; worker-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
  };
}
