// Makes supporter codes for kcaron.top/remove-ads/ (README > Supporters). The secret is read from the environment and
// never printed; it must be the same value as the Pages variable KCARON_SUPPORTER_SECRET.
//
//   node scripts/supporter-code.mjs --days 365 [--count 3]
//   node scripts/supporter-code.mjs --lifetime
import { randomInt } from 'node:crypto';
import { makeCode } from '../worker/supporter.mjs';

const args = process.argv.slice(2);
const option = name => { const at = args.indexOf(name); return at >= 0 ? args[at + 1] : undefined; };
const secret = process.env.KCARON_SUPPORTER_SECRET;
const lifetime = args.includes('--lifetime');
const days = Number(option('--days'));
const count = Number(option('--count') ?? 1);

if (!secret || secret.length < 32) {
  console.error('Set KCARON_SUPPORTER_SECRET (32+ random characters, the same as on Cloudflare Pages) in your shell.');
  process.exitCode = 1;
} else if ((!lifetime && !(Number.isInteger(days) && days > 0 && days <= 3650)) || !(Number.isInteger(count) && count > 0 && count <= 50)) {
  console.error('Usage: node scripts/supporter-code.mjs (--days 1-3650 | --lifetime) [--count 1-50]');
  process.exitCode = 1;
} else {
  // The time left starts now, not when the code is typed in: make the code when the tip arrives.
  const until = lifetime ? null : new Date(Date.now() + days * 86_400_000);
  for (let i = 0; i < count; i++) console.log(await makeCode(secret, until, randomInt(32 ** 4)));
  console.log(until ? `Ends ${until.toISOString().slice(0, 10)} (UTC).` : 'Never ends.');
}
