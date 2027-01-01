// GoldCandle market recaps on kcaron.top: a hub, one "Today's market" page per house that changes every day at the same
// address, and one page per weekly and monthly recap. Daily recaps get no page of their own (sixty near-identical pages
// a house read as filler to Google): the latest one is "Today's market", and the days of a week are a section of its
// weekly page.
//
// The recaps are written by the GoldCandle collector (kevincaron28/Trading-Wow, collector/recaps.ts) and published to
// https://data.kcaron.top/recap/<house>/ (list.json and one <kind>-<key>.json a recap; docs/DATA.md there). The build
// reads them (loadRecaps); Cloudflare rebuilds the site once a day after the new recap is out (README, "Recaps").
// Every number on these pages comes from those files; nothing is estimated here.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { discord } from './products.mjs';
import { goldCandleApp, goldCandleImage, recapHouses, recapsPath } from '../worker/routes.mjs';

export const dataUrl = 'https://data.kcaron.top/';
// The written take on each recap (English and French, checked against the recap's numbers), pushed by the Post recap
// workflow in Trading-Wow (collector/site-text.ts) to its recap-text branch. Optional: a recap without one shows the
// summary built here from its numbers.
export const textUrl = 'https://raw.githubusercontent.com/kevincaron28/Trading-Wow/recap-text/';
const DAY = 86_400;

// ---------------------------------------------------------------------------------------------------------------------
// Data

// Reads the recaps from a local copy of the data (dir: a folder laid out like data.kcaron.top) or from data.kcaron.top.
// Any missing file fails the build, so Cloudflare keeps the last good deploy rather than publishing half a hub.
export async function loadRecaps({ dir, base = dataUrl, textBase = textUrl, houses = recapHouses } = {}) {
  // The text is optional: missing (404, or no file in a local copy) is null; any other failure fails the build.
  const text = async rel => {
    if (dir) return readFile(join(dir, 'recap-text', rel), 'utf8').then(JSON.parse, () => null);
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await fetch(textBase + rel, { signal: AbortSignal.timeout(20_000) });
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
        return await response.json();
      } catch (error) {
        if (attempt >= 2) throw new Error(`GoldCandle recaps: could not read ${textBase}${rel} (${error?.message ?? error})`);
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  };
  const get = async rel => {
    if (dir) return JSON.parse(await readFile(join(dir, rel), 'utf8'));
    let last;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(base + rel, { signal: AbortSignal.timeout(20_000) });
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
        return await response.json();
      } catch (error) {
        last = error;
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
    throw new Error(`GoldCandle recaps: could not read ${base}${rel} (${last?.message ?? last})`);
  };
  const pool = async (jobs, size = 8) => {
    const out = new Array(jobs.length);
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(size, jobs.length) }, async () => {
      while (next < jobs.length) { const i = next++; out[i] = await jobs[i](); }
    }));
    return out;
  };
  const [items, indexMeta] = await Promise.all([get('items.json'), get('index/meta.json')]);
  // The weekly economy page of all regions (Trading-Wow collector/weekly-report.ts). Optional: without it, no link.
  const report = await (dir ? readFile(join(dir, 'reports/weekly/latest.json'), 'utf8').then(JSON.parse)
    : fetch(`${base}reports/weekly/latest.json`, { signal: AbortSignal.timeout(20_000) }).then(response => response.ok ? response.json() : null)).catch(() => null);
  const reportUrl = /^https:\/\/data\.kcaron\.top\/reports\/weekly\/\d{4}-\d{2}-\d{2}\.html$/.test(report?.html ?? '') ? report.html : null;
  const out = { reportUrl, items, indexes: Object.fromEntries((indexMeta.indexes ?? []).map(index => [index.id, index.name])), houses: [] };
  for (const house of houses) {
    const list = await get(`recap/${house.id}/list.json`);
    const read = kind => pool(list[kind].map(([key]) => () => get(`recap/${house.id}/${kind}-${key}.json`)));
    const [daily, weekly, monthly] = await Promise.all([read('daily'), read('weekly'), read('monthly')]);
    if (!daily.length || !weekly.length) throw new Error(`GoldCandle recaps: house ${house.id} has no daily or weekly recap yet`);
    // Text for every page that shows one: Today's market (the latest daily), and every weekly and monthly recap.
    await pool([daily[0], ...weekly, ...monthly].map(recap => async () => { recap.text = await text(`${house.id}/${recap.kind}-${recap.key}.json`); }));
    out.houses.push({ ...house, daily, weekly, monthly });
  }
  return out;
}

// Every recap page the build writes, with the day it last changed (for the sitemap). English paths.
export function recapPages(data) {
  return data.houses.flatMap(house => [
    { path: todayPath(house), lastmod: house.daily[0].end, render: lang => renderToday(data, house, lang) },
    ...['weekly', 'monthly'].flatMap(kind => house[kind].map((recap, index) => ({
      path: recapPath(house, recap), lastmod: recap.end, render: lang => renderRecap(data, house, kind, index, lang)
    })))
  ]);
}

export const todayPath = house => `${recapsPath}${house.slug}/today/`;
export const recapPath = (house, recap) => `${recapsPath}${house.slug}/${recap.kind}-${recap.key}/`;

// ---------------------------------------------------------------------------------------------------------------------
// Words and numbers

const T = {
  en: {
    hubTitle: 'WoW Forever auction house recaps',
    hubDescription: 'Daily, weekly and monthly WoW Forever auction house recaps from GoldCandle: price indexes, biggest movers, record prices, raid consumables and flips, from Blizzard’s hourly data.',
    hubLead: 'What moved on the WoW Forever auction house, from GoldCandle’s hourly price data: a market page that changes every day, a recap every Tuesday after the weekly reset and one on the first of each month.',
    hubAbout: 'About these recaps',
    hubAboutText: [
      'GoldCandle reads Blizzard’s official auction house data for WoW Forever every hour. Each recap compares the end of a period with its start: the GoldCandle 100 index (the hundred items with the most gold traded a day) and its sector indexes, the items that rose and fell the most, new record prices, what sold the most, raid consumables, and how the flips and crafts GoldCandle spotted during the period turned out.',
      'Only real markets count as movers: items that sell ten or more a day, trade at least 500 gold a day and cost 1 gold or more. Prices are hourly medians, so one odd listing does not move them.',
      'A week runs from one US weekly reset to the next (Tuesday, 15:00 UTC). Days and months end at 12:00 UTC. Recaps from before December 22, 2026 keep their old hours: 13:00 UTC, and weeks that ended on Monday.',
      'Every number comes straight from the data. The same recaps are posted every day in the GoldCandle Discord, and each item opens its full chart in the GoldCandle web app.'
    ],
    today: 'Today’s market', todayLead: 'The last 24 hours, updated every day at about 13:00 UTC.',
    latestWeek: 'This week', weeklyArchive: 'Weekly recaps', monthlyArchive: 'Monthly recaps', readRecap: 'Read the recap', readToday: 'See today’s market',
    daily: 'Daily recap', weekly: 'Weekly recap', monthly: 'Monthly recap',
    weekTo: date => `week to ${date}`, dayOf: date => date,
    recapTitle: (kind, when, house) => kind === 'monthly' ? `WoW Forever auction house in ${when}: monthly recap (${house})` : `WoW Forever auction house, ${when}: weekly recap (${house})`,
    recapDescription: (kind, when, house) => `${kind === 'monthly' ? 'Monthly' : 'Weekly'} WoW Forever auction house recap for ${house}, ${when}: price indexes, biggest risers and fallers, record prices, most traded items, raid consumables and flips.`,
    todayTitle: house => `WoW Forever auction house today: prices and movers (${house})`,
    todayDescription: house => `Today’s WoW Forever auction house for ${house}: the day’s biggest price movers, record prices, most traded items and raid consumables, updated daily from Blizzard’s data.`,
    period: (start, end) => `${start} to ${end} UTC`,
    summary: 'In short', watch: 'Worth a look', watchNone: 'Nothing stood out enough to flag today.',
    days: 'Day by day', daysLead: 'Each day of the period, from the daily recaps.', day: 'Day', lastDays: 'The last seven days',
    indexes: 'Price indexes', index: 'Index', start: 'Start', end: 'End', change: 'Change',
    movers: 'Biggest movers', risers: 'Rose the most', fallers: 'Fell the most', item: 'Item', before: 'Before', now: 'Now', soldDay: 'Sold a day', trend: 'Trend',
    records: 'Record prices', highs: 'New highs', lows: 'New lows', record: 'Record', on: 'On', previous: 'Previous record',
    traded: 'Most traded', goldDay: 'Gold a day', market: 'Market',
    raid: 'Raid consumables', raidLead: (sold, change) => `Flasks, elixirs and potions: ${sold} sold a day${change ? `, ${change} on the period before` : ''}.`,
    desk: 'Flips and crafts', flipsLine: (found, paid) => `${found} flip${found === 1 ? '' : 's'} spotted during the period; ${paid} still pay${paid === 1 ? 's' : ''} at the end of it.`,
    craftsLine: (found, still) => `${found} profitable craft${found === 1 ? '' : 's'} spotted; ${still} still profitable at the end.`,
    buy: 'Buy at', target: 'Target', result: 'Result now', profitThen: 'Profit then', profitNow: 'Profit now', crafts: 'Crafts', flips: 'Flips',
    volume: (gold, change) => `Gold traded across the market: ${gold} a day${change ? ` (${change} on the period before)` : ''}.`,
    gl100: 'GoldCandle 100', topRiser: 'Top riser', topFaller: 'Top faller',
    how: 'How to read this recap',
    howText: [
      'Indexes compare the value at the end of the period with the value at its start; the GoldCandle 100 follows the hundred items with the most gold traded a day, and each sector index follows its own family of items. A record is a daily price above (or below) every earlier day GoldCandle has, by at least 2%, with a week or more of history behind it.',
      'Prices are in gold (g) and silver (s), as the auction house shows them. Sold a day is the number of sales GoldCandle counted, spread over the hours it covers. Click any item to open its full price chart in the web app.'
    ],
    more: 'Keep going', openApp: 'Open GoldCandle on the web', android: 'Get GoldCandle on Google Play', discord: 'Get the recap in Discord every day',
    older: 'Older', newer: 'Newer', allRecaps: 'All recaps', thisHouse: 'Auction house',
    regions: 'Every region, once a week',
    regionsText: 'One more page compares the auction houses of the Americas, Europe, Korea and Taiwan for the same week, with the biggest movers of each region.',
    regionsLink: 'Read the weekly economy page', regionsLang: '',
    shows: 'Watch the market shows with Grix', podcast: 'Listen to GoldCandle Weekly on Spotify', podcastUrl: 'https://open.spotify.com/show/6ikgHcuFjhaEnn03KXzGXa',
    noSales: 'Too few sales were counted in this period to rank items by sales.'
  },
  fr: {
    hubTitle: 'Résumés de l’hôtel des ventes de WoW Forever',
    hubDescription: 'Les résumés quotidiens, hebdomadaires et mensuels de l’hôtel des ventes de WoW Forever par GoldCandle : indices de prix, plus fortes variations, prix records, consommables de raid et reventes, d’après les données horaires de Blizzard.',
    hubLead: 'Ce qui a bougé à l’hôtel des ventes de WoW Forever, d’après les prix horaires de GoldCandle : une page du marché mise à jour chaque jour, un résumé chaque mardi après la réinitialisation hebdomadaire et un autre le premier de chaque mois.',
    hubAbout: 'À propos de ces résumés',
    hubAboutText: [
      'GoldCandle lit les données officielles de l’hôtel des ventes de WoW Forever chaque heure. Chaque résumé compare la fin d’une période à son début : l’indice GoldCandle 100 (les cent objets qui échangent le plus d’or par jour) et ses indices sectoriels, les objets qui ont le plus monté et baissé, les nouveaux prix records, ce qui s’est le plus vendu, les consommables de raid, et le sort des reventes et des fabrications repérées par GoldCandle pendant la période.',
      'Seuls les vrais marchés comptent : des objets qui se vendent à au moins dix par jour, échangent au moins 500 pièces d’or par jour et valent 1 pièce d’or ou plus. Les prix sont des médianes horaires, donc une annonce isolée ne les fait pas bouger.',
      'Une semaine va d’une réinitialisation hebdomadaire américaine à la suivante (le mardi, 15 h UTC). Les journées et les mois se terminent à 12 h UTC. Les résumés d’avant le 22 décembre 2026 gardent leurs anciennes heures : 13 h UTC, et des semaines qui finissaient le lundi.',
      'Chaque nombre vient directement des données. Les mêmes résumés sont publiés chaque jour dans le Discord de GoldCandle, et chaque objet ouvre son graphique complet dans l’application Web GoldCandle.'
    ],
    today: 'Le marché aujourd’hui', todayLead: 'Les dernières 24 heures, mises à jour chaque jour vers 13 h UTC.',
    latestWeek: 'Cette semaine', weeklyArchive: 'Résumés hebdomadaires', monthlyArchive: 'Résumés mensuels', readRecap: 'Lire le résumé', readToday: 'Voir le marché aujourd’hui',
    daily: 'Résumé quotidien', weekly: 'Résumé hebdomadaire', monthly: 'Résumé mensuel',
    weekTo: date => `semaine se terminant le ${date}`, dayOf: date => date,
    recapTitle: (kind, when, house) => kind === 'monthly' ? `L’hôtel des ventes de WoW Forever en ${when} : résumé mensuel (${house})` : `L’hôtel des ventes de WoW Forever, ${when} : résumé hebdomadaire (${house})`,
    recapDescription: (kind, when, house) => `Résumé ${kind === 'monthly' ? 'mensuel' : 'hebdomadaire'} de l’hôtel des ventes de WoW Forever pour ${house}, ${when} : indices de prix, plus fortes hausses et baisses, prix records, objets les plus échangés, consommables de raid et reventes.`,
    todayTitle: house => `L’hôtel des ventes de WoW Forever aujourd’hui : prix et variations (${house})`,
    todayDescription: house => `L’hôtel des ventes de WoW Forever aujourd’hui pour ${house} : les plus fortes variations de prix du jour, les prix records, les objets les plus échangés et les consommables de raid, mis à jour chaque jour d’après les données de Blizzard.`,
    period: (start, end) => `du ${start} au ${end} UTC`,
    summary: 'En bref', watch: 'À surveiller', watchNone: 'Rien ne ressortait assez pour être signalé aujourd’hui.',
    days: 'Jour par jour', daysLead: 'Chaque jour de la période, d’après les résumés quotidiens.', day: 'Jour', lastDays: 'Les sept derniers jours',
    indexes: 'Indices de prix', index: 'Indice', start: 'Début', end: 'Fin', change: 'Variation',
    movers: 'Plus fortes variations', risers: 'Les plus fortes hausses', fallers: 'Les plus fortes baisses', item: 'Objet', before: 'Avant', now: 'Maintenant', soldDay: 'Vendus par jour', trend: 'Tendance',
    records: 'Prix records', highs: 'Nouveaux sommets', lows: 'Nouveaux creux', record: 'Record', on: 'Le', previous: 'Record précédent',
    traded: 'Les plus échangés', goldDay: 'Or par jour', market: 'Marché',
    raid: 'Consommables de raid', raidLead: (sold, change) => `Flacons, élixirs et potions : ${sold} vendus par jour${change ? `, ${change} par rapport à la période précédente` : ''}.`,
    desk: 'Reventes et fabrications', flipsLine: (found, paid) => `${found} revente${found > 1 ? 's' : ''} repérée${found > 1 ? 's' : ''} pendant la période; ${paid} rapporte${paid > 1 ? 'nt' : ''} encore à la fin.`,
    craftsLine: (found, still) => `${found} fabrication${found > 1 ? 's' : ''} rentable${found > 1 ? 's' : ''} repérée${found > 1 ? 's' : ''}; ${still} le ${still > 1 ? 'sont' : 'est'} encore à la fin.`,
    buy: 'Achat à', target: 'Cible', result: 'Résultat', profitThen: 'Profit alors', profitNow: 'Profit maintenant', crafts: 'Fabrications', flips: 'Reventes',
    volume: (gold, change) => `Or échangé sur tout le marché : ${gold} par jour${change ? ` (${change} par rapport à la période précédente)` : ''}.`,
    gl100: 'GoldCandle 100', topRiser: 'Plus forte hausse', topFaller: 'Plus forte baisse',
    how: 'Comment lire ce résumé',
    howText: [
      'Les indices comparent la valeur à la fin de la période à celle du début; le GoldCandle 100 suit les cent objets qui échangent le plus d’or par jour, et chaque indice sectoriel suit sa propre famille d’objets. Un record est un prix quotidien au-dessus (ou en dessous) de tous les jours précédents connus de GoldCandle, d’au moins 2 %, avec au moins une semaine d’historique.',
      'Les prix sont en pièces d’or (g) et d’argent (s), comme à l’hôtel des ventes. Vendus par jour est le nombre de ventes comptées par GoldCandle, réparti sur les heures couvertes. Cliquez sur un objet pour ouvrir son graphique complet dans l’application Web.'
    ],
    more: 'Pour aller plus loin', openApp: 'Ouvrir GoldCandle sur le Web', android: 'GoldCandle sur Google Play', discord: 'Recevoir le résumé chaque jour dans Discord',
    older: 'Plus ancien', newer: 'Plus récent', allRecaps: 'Tous les résumés', thisHouse: 'Hôtel des ventes',
    regions: 'Toutes les régions, une fois par semaine',
    regionsText: 'Une autre page compare les hôtels des ventes des Amériques, de l’Europe, de la Corée et de Taïwan pour la même semaine, avec les plus fortes variations de chaque région.',
    regionsLink: 'Lire la page de l’économie de la semaine', regionsLang: ' (en anglais)',
    shows: 'Regarder les émissions du marché avec Grix (en anglais)', podcast: 'Écouter Semaine en Or sur Spotify', podcastUrl: 'https://open.spotify.com/show/1Eq1JEzRGodhXVpNFBb3Wf',
    noSales: 'Trop peu de ventes ont été comptées pendant cette période pour classer les objets selon les ventes.'
  }
};

const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const at = (lang, path) => lang === 'fr' ? '/fr' + path : path;
const arrow = '<span aria-hidden="true">→</span>';
const locale = lang => lang === 'fr' ? 'fr-CA' : 'en-CA';
const grouped = (n, lang) => Math.round(n).toLocaleString(locale(lang)).replace(/\u202f|\u00a0/g, ' ');

// A change in percent: whole numbers from 10% up, one decimal below (as the app and the Discord posts).
export function pct(value, lang, signed = true) {
  const abs = Math.abs(value);
  const n = abs >= 10 ? Math.round(abs).toString() : abs.toFixed(1);
  const sign = signed ? (value > 0 ? '+' : value < 0 ? '−' : '') : '';
  return lang === 'fr' ? `${sign}${n.replace('.', ',')} %` : `${sign}${n}%`;
}

// Copper as the auction house shows it: 1,234g, 12.5g, 45s, 7c.
export function money(copper, lang) {
  const value = Math.abs(copper);
  const sign = copper < 0 ? '−' : '';
  const decimal = (n, digits) => {
    const text = n.toFixed(digits).replace(/\.?0+$/, '');
    return lang === 'fr' ? text.replace('.', ',') : text;
  };
  if (value >= 1_000_000) return `${sign}${grouped(value / 10_000, lang)}g`;
  if (value >= 10_000) return `${sign}${decimal(value / 10_000, 2)}g`;
  if (value >= 100) return `${sign}${decimal(value / 100, 1)}s`;
  return `${sign}${Math.round(value)}c`;
}

// Dates: every period ends between 12:00 and 15:00 UTC, so the UTC calendar day is the day the recap is named after.
export const dateText = (seconds, lang, year = true) => new Date(seconds * 1000).toLocaleDateString(locale(lang), { day: 'numeric', month: 'long', ...(year ? { year: 'numeric' } : {}), timeZone: 'UTC' });
const hourText = (seconds, lang) => {
  const hour = new Date(seconds * 1000).getUTCHours();
  return lang === 'fr' ? `${hour} h` : `${String(hour).padStart(2, '0')}:00`;
};
// The period with its own hours: they changed on December 22, 2026, and a week ends at the weekly reset.
const periodText = (recap, lang) => T[lang].period(`${dateText(recap.start, lang, false)}, ${hourText(recap.start, lang)}`, `${dateText(recap.end, lang)}, ${hourText(recap.end, lang)}`);
const monthText = (key, lang) => new Date(`${key}-01T12:00:00Z`).toLocaleDateString(locale(lang), { month: 'long', year: 'numeric', timeZone: 'UTC' });
const isoDay = seconds => new Date(seconds * 1000).toISOString().slice(0, 10);
const when = (recap, lang) => recap.kind === 'monthly' ? monthText(recap.key, lang) : T[lang].weekTo(dateText(recap.end, lang));

const itemName = (data, id, lang) => data.items[id]?.[lang === 'fr' ? 1 : 0] || `#${id}`;
const indexName = (data, id, lang) => data.indexes[id]?.[lang] ?? id;
const houseName = (house, lang) => `${house.label[lang]}, ${house.region}`;

// The short written take on a period, from its own numbers (the template the Discord post falls back to, in the
// collector's src/lib/weekly.ts recapSummary), plus the gold traded.
export function summaryLines(data, recap, lang) {
  const fr = lang === 'fr';
  const period = { daily: { en: 'over the day', fr: 'sur la journée' }, weekly: { en: 'this week', fr: 'cette semaine' }, monthly: { en: 'this month', fr: 'ce mois-ci' } }[recap.kind][lang];
  const out = [];
  const gl = recap.indexes?.find(([id]) => id === 'gl100');
  if (gl) {
    const c = gl[3];
    if (Math.abs(c) < 0.5) out.push(fr ? `Le GoldCandle 100 est resté stable ${period} (${pct(c, lang)}).` : `The GoldCandle 100 held steady ${period} (${pct(c, lang)}).`);
    else if (c > 0) out.push(fr ? `Le GoldCandle 100 a monté de ${pct(c, lang, false)} ${period}.` : `The GoldCandle 100 rose ${pct(c, lang, false)} ${period}.`);
    else out.push(fr ? `Le GoldCandle 100 a baissé de ${pct(c, lang, false)} ${period}.` : `The GoldCandle 100 fell ${pct(c, lang, false)} ${period}.`);
  }
  const sectors = (recap.indexes ?? []).filter(([id, , , c]) => id !== 'gl100' && Math.abs(c) >= 3);
  const fell = sectors.filter(x => x[3] < 0).sort((a, b) => a[3] - b[3])[0];
  const rose = sectors.filter(x => x[3] > 0).sort((a, b) => b[3] - a[3])[0];
  const parts = [];
  if (rose) parts.push(fr ? `l’indice ${indexName(data, rose[0], lang)} a monté de ${pct(rose[3], lang, false)}` : `${indexName(data, rose[0], lang)} rose ${pct(rose[3], lang, false)}`);
  if (fell) parts.push(fr ? `l’indice ${indexName(data, fell[0], lang)} a baissé de ${pct(fell[3], lang, false)}` : `${indexName(data, fell[0], lang)} fell ${pct(fell[3], lang, false)}`);
  if (parts.length) { const text = parts.join(fr ? ' et ' : ' and '); out.push(`${text[0].toUpperCase()}${text.slice(1)}.`); }
  const top = recap.risers?.[0];
  if (top) out.push(fr ? `Plus forte hausse : ${itemName(data, top[0], lang)} (${pct(top[3], lang)}), de ${money(top[1], lang)} à ${money(top[2], lang)}.` : `Biggest riser: ${itemName(data, top[0], lang)} (${pct(top[3], lang)}), from ${money(top[1], lang)} to ${money(top[2], lang)}.`);
  const drop = recap.fallers?.[0];
  if (drop) out.push(fr ? `Plus forte baisse : ${itemName(data, drop[0], lang)} (${pct(drop[3], lang)}), de ${money(drop[1], lang)} à ${money(drop[2], lang)}.` : `Biggest faller: ${itemName(data, drop[0], lang)} (${pct(drop[3], lang)}), from ${money(drop[1], lang)} to ${money(drop[2], lang)}.`);
  const busiest = recap.traded?.[0];
  if (busiest) out.push(fr ? `Le plus échangé : ${itemName(data, busiest[0], lang)}, environ ${grouped(busiest[2], lang)} vendus par jour pour ${money(busiest[1], lang)} d’or.` : `Most traded: ${itemName(data, busiest[0], lang)}, about ${grouped(busiest[2], lang)} sold a day for ${money(busiest[1], lang)} of gold.`);
  if (recap.volume) out.push(T[lang].volume(money(recap.volume.perDay, lang), recap.volume.prevPerDay ? pct(recap.volume.change, lang) : ''));
  if (recap.raid?.change != null && Math.abs(recap.raid.change) >= 3) {
    const c = recap.raid.change;
    out.push(fr ? `Consommables de raid : ventes ${c > 0 ? 'en hausse' : 'en baisse'} de ${pct(c, lang, false)} par rapport à la période précédente.` : `Raid consumables: sales ${c > 0 ? 'up' : 'down'} ${pct(c, lang, false)} on the period before.`);
  }
  if (recap.flips?.found > 0) out.push(T[lang].flipsLine(recap.flips.found, recap.flips.paid));
  const reb = recap.rebalance;
  if (reb && reb.next > recap.end && reb.next - recap.end <= 7 * DAY) {
    out.push(fr ? `Rééquilibrage ${reb.quarterly ? 'trimestriel' : 'mensuel'} des indices le ${dateText(reb.next, lang, false)} à 15 h UTC.` : `The indexes rebalance on ${dateText(reb.next, lang, false)} at 15:00 UTC (${reb.quarterly ? 'quarterly review' : 'monthly'}).`);
  }
  return out;
}

// "Worth a look" on Today's market: facts that a trader acts on, each straight from the recap. No advice is invented:
// a record low on a busy item, a record high, a flip that still pays and a craft still in profit.
export function watchLines(data, recap, lang) {
  const fr = lang === 'fr';
  const name = id => itemName(data, id, lang);
  const out = [];
  const low = [...(recap.lows ?? [])].sort((a, b) => b[5] - a[5])[0];
  if (low) out.push(fr
    ? `${name(low[0])} a touché son plus bas à ${money(low[1], lang)} (record précédent ${money(low[3], lang)}) et se vend à environ ${grouped(low[5], lang)} par jour : un prix d’achat à surveiller si vous l’utilisez.`
    : `${name(low[0])} hit a record low of ${money(low[1], lang)} (previous low ${money(low[3], lang)}) while selling about ${grouped(low[5], lang)} a day: a price to watch if you use it.`);
  const high = [...(recap.highs ?? [])].sort((a, b) => b[5] - a[5])[0];
  if (high) out.push(fr
    ? `${name(high[0])} a atteint un sommet à ${money(high[1], lang)} (record précédent ${money(high[3], lang)}) : un bon moment pour vendre si vous en avez.`
    : `${name(high[0])} set a record high of ${money(high[1], lang)} (previous high ${money(high[3], lang)}): a good moment to sell if you hold some.`);
  const flip = (recap.flips?.rows ?? []).filter(row => row[6] > 0).sort((a, b) => b[6] - a[6])[0];
  if (flip) out.push(fr
    ? `Revente qui rapporte encore : ${name(flip[0])}, repérée à ${money(flip[2], lang)}, vaut ${money(flip[5], lang)} maintenant (${pct(flip[6], lang)}).`
    : `A flip that still pays: ${name(flip[0])}, spotted at ${money(flip[2], lang)}, is worth ${money(flip[5], lang)} now (${pct(flip[6], lang)}).`);
  const craft = (recap.crafts?.rows ?? []).filter(row => row[4] > 0).sort((a, b) => b[4] - a[4])[0];
  if (craft) out.push(fr
    ? `Fabrication encore rentable : ${name(craft[0])}, environ ${money(craft[4], lang)} de profit par fabrication au prix actuel (${pct(craft[5], lang)}).`
    : `A craft still in profit: ${name(craft[0])}, about ${money(craft[4], lang)} profit per craft at today’s prices (${pct(craft[5], lang)}).`);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------------
// Pieces

const appLink = (house, id) => `${goldCandleApp}?house=${house.id}&amp;item=${id}`;
function itemCell(data, house, id, lang) {
  const icon = data.items[id]?.[5];
  const img = icon ? `<img src="https://render.worldofwarcraft.com/forever-us/icons/56/${escape(icon)}.jpg" width="20" height="20" alt="" loading="lazy">` : '';
  return `<a class="recap-item" href="${appLink(house, id)}">${img}<span>${escape(itemName(data, id, lang))}</span></a>`;
}
const delta = (value, lang) => `<span class="${value > 0 ? 'up' : value < 0 ? 'down' : 'flat'}">${pct(value, lang)}</span>`;

// A small line chart drawn from the recap's 24 prices across the period (no script, no inline style: the CSP allows
// neither on these pages).
export function sparkline(points) {
  if (!points || points.length < 2) return '';
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const xy = points.map((p, i) => `${(i * 80 / (points.length - 1)).toFixed(1)},${(22 - (p - min) / span * 20).toFixed(1)}`).join(' ');
  const trend = points.at(-1) > points[0] ? 'up' : points.at(-1) < points[0] ? 'down' : 'flat';
  return `<svg class="spark ${trend}" viewBox="0 0 80 24" width="80" height="24" aria-hidden="true"><polyline points="${xy}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

const table = (head, rows, numeric = []) => rows.length ? `<div class="recap-table"><table>
      <thead><tr>${head.map((cell, i) => `<th${numeric.includes(i) ? ' class="n"' : ''} scope="col">${cell}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row => `<tr>${row.map((cell, i) => `<td${numeric.includes(i) ? ' class="n"' : ''}>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>` : '';
const section = (id, heading, body) => body ? `<section aria-labelledby="${id}"><h2 id="${id}">${heading}</h2>${body}</section>` : '';
const paragraphs = lines => lines.map(line => `<p>${escape(line)}</p>`).join('');

function recapSections(data, house, recap, lang, days = []) {
  const t = T[lang];
  const item = id => itemCell(data, house, id, lang);
  const out = [];
  if (days.length > 1) {
    out.push(section('recap-days', recap.kind === 'daily' ? t.lastDays : t.days, `${recap.kind === 'daily' ? '' : `<p>${t.daysLead}</p>`}${table(
      [t.day, t.gl100, t.goldDay, t.topRiser, t.topFaller],
      days.map(day => {
        const gl = day.indexes?.find(([id]) => id === 'gl100');
        const r = day.risers?.[0];
        const f = day.fallers?.[0];
        return [dateText(day.end, lang, false), gl ? delta(gl[3], lang) : '–', day.volume ? money(day.volume.perDay, lang) : '–',
          r ? `${item(r[0])} ${delta(r[3], lang)}` : '–', f ? `${item(f[0])} ${delta(f[3], lang)}` : '–'];
      }), [1, 2])}`));
  }
  if (recap.indexes?.length) {
    out.push(section('recap-indexes', t.indexes, table([t.index, t.start, t.end, t.change],
      recap.indexes.map(([id, from, to, change]) => [escape(indexName(data, id, lang)), from.toFixed(2), to.toFixed(2), delta(change, lang)]), [1, 2, 3])));
  }
  const moverRows = rows => rows.map(([id, from, to, change, sold]) => [item(id), money(from, lang), money(to, lang), delta(change, lang), grouped(sold, lang), sparkline(recap.sparks?.[id])]);
  const moverHead = [t.item, t.before, t.now, t.change, t.soldDay, t.trend];
  if (recap.risers?.length || recap.fallers?.length) {
    out.push(section('recap-movers', t.movers, `${recap.risers?.length ? `<h3>${t.risers}</h3>${table(moverHead, moverRows(recap.risers), [1, 2, 3, 4])}` : ''}${recap.fallers?.length ? `<h3>${t.fallers}</h3>${table(moverHead, moverRows(recap.fallers), [1, 2, 3, 4])}` : ''}`));
  }
  const recordRows = rows => rows.map(([id, price, day, previous, , sold]) => [item(id), money(price, lang), dateText(day, lang, false), money(previous, lang), grouped(sold, lang)]);
  const recordHead = [t.item, t.record, t.on, t.previous, t.soldDay];
  if (recap.highs?.length || recap.lows?.length) {
    out.push(section('recap-records', t.records, `${recap.highs?.length ? `<h3>${t.highs}</h3>${table(recordHead, recordRows(recap.highs), [1, 3, 4])}` : ''}${recap.lows?.length ? `<h3>${t.lows}</h3>${table(recordHead, recordRows(recap.lows), [1, 3, 4])}` : ''}`));
  }
  if (recap.traded?.length) {
    out.push(section('recap-traded', t.traded, table([t.item, t.goldDay, t.soldDay, t.market, t.change],
      recap.traded.map(([id, gold, sold, market, change]) => [item(id), money(gold, lang), grouped(sold, lang), money(market, lang), change == null ? '–' : delta(change, lang)]), [1, 2, 3, 4])));
  } else if (recap.salesKnown === false) {
    out.push(section('recap-traded', t.traded, `<p>${t.noSales}</p>`));
  }
  if (recap.raid?.rows?.length) {
    out.push(section('recap-raid', t.raid, `<p>${t.raidLead(grouped(recap.raid.soldPerDay, lang), recap.raid.prevSoldPerDay ? pct(recap.raid.change, lang) : '')}</p>${table([t.item, t.soldDay, t.market, t.change],
      recap.raid.rows.map(([id, sold, market, change]) => [item(id), grouped(sold, lang), money(market, lang), change == null ? '–' : delta(change, lang)]), [1, 2, 3])}`));
  }
  const flips = recap.flips?.rows?.length ? `<h3>${t.flips}</h3><p>${t.flipsLine(recap.flips.found, recap.flips.paid)}</p>${table([t.item, t.buy, t.target, t.now, t.result],
    recap.flips.rows.slice(0, 8).map(row => [item(row[0]), money(row[2], lang), money(row[3], lang), money(row[5], lang), delta(row[6], lang)]), [1, 2, 3, 4])}` : '';
  const crafts = recap.crafts?.rows?.length ? `<h3>${t.crafts}</h3><p>${t.craftsLine(recap.crafts.found, recap.crafts.stillProfitable)}</p>${table([t.item, t.profitThen, t.profitNow, t.change],
    recap.crafts.rows.slice(0, 8).map(row => [item(row[0]), money(row[2], lang), money(row[4], lang), delta(row[5], lang)]), [1, 2, 3])}` : '';
  if (flips || crafts) out.push(section('recap-desk', t.desk, flips + crafts));
  return out.join('\n    ');
}

function moreSection(lang) {
  const t = T[lang];
  return section('recap-more', t.more, `<ul>
      <li><a class="text-link" href="${goldCandleApp}">${t.openApp} ${arrow}</a></li>
      <li><a class="text-link" href="https://play.google.com/store/apps/details?id=top.kcaron.goldline">${t.android} ${arrow}</a></li>
      <li><a class="text-link" href="${discord}">${t.discord} ${arrow}</a></li>
      <li><a class="text-link" href="https://www.youtube.com/@GrixGoldCandle" rel="noopener">${t.shows} ${arrow}</a></li>
      <li><a class="text-link" href="${t.podcastUrl}" rel="noopener">${t.podcast} ${arrow}</a></li>
      <li><a class="text-link" href="${at(lang, '/articles/auction-house-price-basics/')}">${escape(lang === 'fr' ? 'Les bases des prix à l’hôtel des ventes' : 'Auction house price basics')} ${arrow}</a></li>
    </ul>`);
}

// The model's take on the period, when it passed the collector's accuracy guard (source "ai" or "ai-retry"); a template
// text is not shown, since summaryLines says the same from the same numbers.
const takeSection = (recap, lang) => {
  const take = recap.text?.[lang];
  return take?.text && /^ai/.test(take.source ?? '') ? `<div class="recap-take">${take.text.split(/\n+/).filter(Boolean).map(line => `<p>${escape(line)}</p>`).join('')}</div>` : '';
};

const howSection = lang => section('recap-how', T[lang].how, paragraphs(T[lang].howText));
const crumb = lang => `<a class="crumb" href="${at(lang, recapsPath)}"><span aria-hidden="true">←</span> ${T[lang].allRecaps}</a>`;

function articleData(path, lang, title, description, recap) {
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: `${lang}-CA`,
    datePublished: new Date(recap.end * 1000).toISOString(), dateModified: new Date(recap.end * 1000).toISOString(),
    author: { '@type': 'Person', name: 'Kevin Caron', url: 'https://kcaron.top/about/' },
    publisher: { '@type': 'Organization', name: 'K Caron Projects', url: 'https://kcaron.top/' },
    mainEntityOfPage: `https://kcaron.top${at(lang, path)}`
  }).replace(/</g, '\\u003c')}</script>\n  `;
}

// ---------------------------------------------------------------------------------------------------------------------
// Pages. `layout` is site/pages.mjs's (passed in, so this file does not import the page templates).

let layout;
export const useLayout = fn => { layout = fn; };

// The dailies that end inside a weekly or monthly recap, oldest first.
const daysOf = (house, recap) => house.daily.filter(day => day.end > recap.start && day.end <= recap.end).sort((a, b) => a.end - b.end);

export function renderHub(data, lang) {
  const t = T[lang];
  const blocks = data.houses.map(house => {
    const today = house.daily[0];
    const week = house.weekly[0];
    const archive = (kind, heading) => house[kind].length ? `<h3>${heading}</h3><ul class="recap-archive">${house[kind].map(recap =>
      `<li><a class="text-link" href="${at(lang, recapPath(house, recap))}">${escape(recap.kind === 'monthly' ? monthText(recap.key, lang) : dateText(recap.end, lang))}</a></li>`).join('')}</ul>` : '';
    return `<section aria-labelledby="house-${house.slug}"><h2 id="house-${house.slug}">${escape(houseName(house, lang))}</h2>
      <article class="recap-card" aria-labelledby="today-${house.slug}"><h3 id="today-${house.slug}">${t.today} · ${escape(dateText(today.end, lang))}</h3>
        ${takeSection(today, lang) || paragraphs(summaryLines(data, today, lang).slice(0, 4))}
        <p><a class="text-link" href="${at(lang, todayPath(house))}">${t.readToday} ${arrow}</a></p></article>
      <article class="recap-card" aria-labelledby="week-${house.slug}"><h3 id="week-${house.slug}">${t.latestWeek} · ${escape(when(week, lang))}</h3>
        ${takeSection(week, lang) || paragraphs(summaryLines(data, week, lang).slice(0, 4))}
        <p><a class="text-link" href="${at(lang, recapPath(house, week))}">${t.readRecap} ${arrow}</a></p></article>
      ${archive('weekly', t.weeklyArchive)}${archive('monthly', t.monthlyArchive)}
    </section>`;
  }).join('\n    ');
  return layout(lang, recapsPath, { title: t.hubTitle, description: t.hubDescription, theme: 'goblin', image: goldCandleImage, body: `<main id="main" class="shell text-page recap-page">
    <a class="crumb" href="${at(lang, '/goldcandle/')}"><span aria-hidden="true">←</span> GoldCandle</a>
    <h1>${t.hubTitle}</h1><p>${t.hubLead}</p>
    ${blocks}
    ${data.reportUrl ? section('recaps-regions', t.regions, `<p>${t.regionsText}</p><p><a class="text-link" href="${data.reportUrl}">${t.regionsLink}${t.regionsLang} ${arrow}</a></p>`) : ''}
    ${section('recaps-about', t.hubAbout, paragraphs(t.hubAboutText))}
    ${howSection(lang)}
    ${moreSection(lang)}
  </main>` });
}

export function renderToday(data, house, lang) {
  const t = T[lang];
  const recap = house.daily[0];
  const path = todayPath(house);
  const title = t.todayTitle(houseName(house, lang));
  const description = t.todayDescription(houseName(house, lang));
  const watch = watchLines(data, recap, lang);
  const days = house.daily.slice(0, 7).reverse();
  return layout(lang, path, { title, description, theme: 'goblin', image: goldCandleImage, ogType: 'article', head: articleData(path, lang, title, description, recap), body: `<main id="main" class="shell text-page recap-page">
    ${crumb(lang)}
    <p class="label">${escape(houseName(house, lang))} · ${t.daily}</p>
    <h1>${t.today} · ${escape(dateText(recap.end, lang))}</h1>
    <p>${t.todayLead} <span class="recap-period">${escape(periodText(recap, lang))}</span></p>
    ${takeSection(recap, lang)}
    ${section('recap-summary', t.summary, paragraphs(summaryLines(data, recap, lang)))}
    ${section('recap-watch', t.watch, watch.length ? `<ul>${watch.map(line => `<li>${escape(line)}</li>`).join('')}</ul>` : `<p>${t.watchNone}</p>`)}
    ${recapSections(data, house, recap, lang, days)}
    <nav class="recap-nav" aria-label="${t.allRecaps}"><a class="text-link" href="${at(lang, recapPath(house, house.weekly[0]))}">${t.latestWeek}: ${escape(when(house.weekly[0], lang))} ${arrow}</a></nav>
    ${howSection(lang)}
    ${moreSection(lang)}
  </main>` });
}

export function renderRecap(data, house, kind, index, lang) {
  const t = T[lang];
  const recap = house[kind][index];
  const path = recapPath(house, recap);
  const title = t.recapTitle(kind, when(recap, lang), houseName(house, lang));
  const description = t.recapDescription(kind, when(recap, lang), houseName(house, lang));
  const newer = house[kind][index - 1];
  const older = house[kind][index + 1];
  const name = r => escape(r.kind === 'monthly' ? monthText(r.key, lang) : dateText(r.end, lang));
  return layout(lang, path, { title, description, theme: 'goblin', image: goldCandleImage, ogType: 'article', head: articleData(path, lang, title, description, recap), body: `<main id="main" class="shell text-page recap-page">
    ${crumb(lang)}
    <p class="label">${escape(houseName(house, lang))} · ${t[kind]}</p>
    <h1>${escape(kind === 'monthly' ? `${t.monthly} · ${monthText(recap.key, lang)}` : `${t.weekly} · ${when(recap, lang)}`)}</h1>
    <p class="recap-period">${escape(periodText(recap, lang))}</p>
    ${takeSection(recap, lang)}
    ${section('recap-summary', t.summary, paragraphs(summaryLines(data, recap, lang)))}
    ${recapSections(data, house, recap, lang, daysOf(house, recap))}
    <nav class="recap-nav" aria-label="${t.allRecaps}">${older ? `<a class="text-link" href="${at(lang, recapPath(house, older))}"><span aria-hidden="true">←</span> ${t.older}: ${name(older)}</a>` : ''}${newer ? `<a class="text-link" href="${at(lang, recapPath(house, newer))}">${t.newer}: ${name(newer)} ${arrow}</a>` : `<a class="text-link" href="${at(lang, todayPath(house))}">${t.today} ${arrow}</a>`}</nav>
    ${howSection(lang)}
    ${moreSection(lang)}
  </main>` });
}

export { isoDay };
