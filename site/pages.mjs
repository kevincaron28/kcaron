import { copy, github, origin, socials } from './content.mjs';
import { addonInstall, addons, comingAddons, discord, goblinTesterSteps, products, statusLabels } from './products.mjs';
import { adFreePages, adHead, french, goldCandleApp, noindexPages } from '../worker/routes.mjs';
import { articles } from './articles.mjs';
import { newsLegal, newsPrivacyPath, newsTermsPath } from './news-legal.mjs';

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const at = (lang, path) => lang === 'fr' ? french(path) : path;
const arrow = '<span aria-hidden="true">→</span>';
const external = '<span aria-hidden="true">↗</span>';
const isExternal = href => /^https?:/.test(href);
const button = (href, label, outline = false) =>
  `<a class="button${outline ? ' button-outline' : ''}" href="${escape(href)}">${escape(label)} ${isExternal(href) ? external : arrow}</a>`;
const productBySlug = slug => products.find(product => product.slug === slug);
const nav = ['guilded', 'cardstead', 'goldcandle'];

// head: extra tags for the <head> (the recap pages' structured data); ogType: 'article' for dated pages.
export function layout(lang, path, { title, description, theme = '', body, head = '', ogType = 'website', consent = !adFreePages.has(path) }) {
  const t = copy[lang];
  const url = at(lang, path);
  const fullTitle = path === '/' ? t.title : `${title} — Kevin Caron`;
  const current = slug => path.startsWith(`/${slug}/`) ? ' aria-current="page"' : '';
  const socialLinks = socials.map(social => `<li><a href="${social.url}" rel="noopener">${social.name}</a></li>`).join('');
  const footerProducts = products.map(product => `<li><a href="${at(lang, `/${product.slug}/`)}">${escape(product.name)}</a></li>`).join('');
  return `<!doctype html>
<html lang="${lang}-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f4f1ea" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#121314" media="(prefers-color-scheme: dark)">
  <meta name="google-adsense-account" content="ca-pub-6948243189424271">
  <title>${escape(fullTitle)}</title>
  <meta name="description" content="${escape(description)}">
  ${noindexPages.has(path) ? '<meta name="robots" content="noindex,follow">\n  ' : ''}<link rel="canonical" href="${origin}${url}">
  <link rel="alternate" hreflang="en-CA" href="${origin}${path}">
  <link rel="alternate" hreflang="fr-CA" href="${origin}${french(path)}">
  <link rel="alternate" hreflang="x-default" href="${origin}${path}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="K Caron Projects">
  <meta property="og:title" content="${escape(fullTitle)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${origin}${url}">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:image" content="${origin}/assets/${lang === 'fr' ? 'social-fr.png' : 'social.png'}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(t.socialAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/portfolio.css">
  ${head}${noindexPages.has(path) ? '' : adHead(consent)}</head>
<body${theme ? ` class="theme-${theme}"` : ''}>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="header">
    <div class="shell header-inner">
      <a class="wordmark" href="${at(lang, '/')}"><span class="mark" aria-hidden="true">KC</span><span>Kevin Caron</span></a>
      <nav class="navigation" aria-label="${t.menu}">
        ${nav.map(slug => `<a href="${at(lang, `/${slug}/`)}"${current(slug)}>${productBySlug(slug).name}</a>`).join('\n        ')}
        <a href="${at(lang, '/')}#more">${lang === 'fr' ? 'Autres projets' : 'More'}</a>
        <a href="${at(lang, '/articles/')}">${t.articlesNav}</a>
        <a href="${at(lang, '/about/')}"${path === '/about/' ? ' aria-current="page"' : ''}>${t.about}</a>
      </nav>
      <div class="languages" aria-label="Language / Langue">
        <a href="${path}" lang="en-CA" hreflang="en-CA" aria-label="English"${lang === 'en' ? ' aria-current="page"' : ''}>EN</a>
        <a href="${french(path)}" lang="fr-CA" hreflang="fr-CA" aria-label="Français"${lang === 'fr' ? ' aria-current="page"' : ''}>FR</a>
      </div>
    </div>
  </header>
  ${body}
  <footer class="footer">
    <div class="shell footer-inner">
      <div class="footer-brand"><a class="wordmark" href="${at(lang, '/')}"><span class="mark" aria-hidden="true">KC</span><span>Kevin Caron</span></a><p>${t.footer}</p></div>
      <nav aria-label="${t.products}"><p class="label">${t.products}</p><ul>${footerProducts}<li><a href="${at(lang, '/addons/')}">${t.addonsTitle}</a></li></ul></nav>
      <nav aria-label="${t.elsewhere}"><p class="label">${t.elsewhere}</p><ul><li><a href="${at(lang, '/about/')}">${t.about}</a></li><li><a href="${at(lang, '/contact/')}">${t.contact}</a></li><li><a href="${at(lang, '/articles/')}">${t.articlesNav}</a></li><li><a href="${discord}">Discord</a></li><li><a href="${github}">GitHub</a></li><li><a href="${at(lang, '/privacy/')}">${t.privacy}</a></li><li><a href="${at(lang, '/remove-ads/')}">${t.removeAds}</a></li></ul></nav>
      <nav aria-label="${t.follow}"><p class="label">${t.follow}</p><ul>${socialLinks}</ul></nav>
    </div>
  </footer>
  ${consent ? '<script src="/consent.js" defer></script>' : ''}
</body>
</html>
`;
}

function shotSrc(shot, lang) {
  return `/assets/products/${shot.src}${shot.lang ? `-${lang}` : ''}.webp`;
}

function image(shot, lang, eager = false, alt = true) {
  return `<img src="${shotSrc(shot, lang)}" width="${shot.width}" height="${shot.height}" alt="${alt ? escape(shot.alt[lang]) : ''}"${eager ? '' : ' loading="lazy"'}>`;
}

function framed(shot, lang, eager = false) {
  return `<div class="${shot.frame === 'phone' ? 'phone' : 'wide-shot'}">${image(shot, lang, eager)}</div>`;
}

function badges(product, lang) {
  return `<div class="badges">${product.statuses.map(([kind, what]) =>
    `<span class="badge badge-${kind}">${escape(what[lang])} <b>${escape(statusLabels[kind][lang])}</b></span>`).join('')}</div>`;
}

const number = index => String(index + 1).padStart(2, '0');
const label = (index, text) => `<p class="label"><span class="num">${number(index)}</span> ${text}</p>`;

// The home page's table of contents: every product, with each platform's status.
function indexRow(product, lang, index) {
  const icon = product.icon ? `<img src="/assets/products/${product.icon}" width="40" height="40" alt="">` : `<span class="initial" aria-hidden="true">${product.name[0]}</span>`;
  return `<li><a class="index-row theme-${product.theme}" href="${at(lang, `/${product.slug}/`)}">
      <span class="num">${number(index)}</span>${icon}
      <span class="index-text"><strong>${escape(product.name)}</strong><small>${escape(product.category[lang])}</small></span>
      <span class="dots">${product.statuses.map(([kind, what]) => `<span class="dot dot-${kind}" title="${escape(what[lang])} · ${escape(statusLabels[kind][lang])}"></span>`).join('')}</span>
      <span class="go" aria-hidden="true">→</span>
    </a></li>`;
}

function panel(product, lang, index) {
  const t = copy[lang];
  const phones = product.shots.filter(shot => shot.frame === 'phone').slice(0, 3);
  const primary = product.links.find(link => link.primary);
  const href = primary && (primary.href.startsWith('/') ? primary.href : primary.href);
  return `<article class="panel theme-${product.theme}${index % 2 ? ' flip' : ''}" aria-labelledby="panel-${product.slug}">
    <div class="panel-text">
      <p class="label"><span class="num">${number(index)}</span> ${escape(product.category[lang])}</p>
      <div class="panel-name"><img src="/assets/products/${product.icon}" width="56" height="56" alt=""><h3 id="panel-${product.slug}">${escape(product.name)}</h3></div>
      <p class="panel-tagline">${product.tagline[lang]}</p>
      <ul class="platforms">${product.statuses.map(([kind, what]) => `<li><span>${escape(what[lang])}</span><span class="badge badge-${kind}"><b>${escape(statusLabels[kind][lang])}</b></span></li>`).join('')}</ul>
      <div class="actions">${button(at(lang, `/${product.slug}/`), t.details)}${primary ? button(href, primary.label[lang], true) : ''}</div>
    </div>
    <div class="panel-media" aria-hidden="true">${phones.map(shot => `<div class="phone">${image(shot, lang, false, false)}</div>`).join('')}</div>
  </article>`;
}

function tile(lang, { href, theme = '', label: eyebrow, title, icon, text, status, media = '' }) {
  const t = copy[lang];
  const inner = `${media}<div class="tile-body">
      <p class="label">${eyebrow}</p>
      <div class="tile-name">${icon}<h3>${title}</h3></div>
      <div class="badges">${status}</div>
      <p>${text}</p>
      ${href ? `<span class="more-link">${t.details} ${arrow}</span>` : ''}
    </div>`;
  return href ? `<a class="tile${theme ? ` theme-${theme}` : ''}" href="${href}">${inner}</a>` : `<div class="tile${theme ? ` theme-${theme}` : ''}">${inner}</div>`;
}

export function renderHome(lang) {
  const t = copy[lang];
  const featured = ['guilded', 'cardstead', 'goldcandle', 'trash-pull'].map(productBySlug);
  const lantern = productBySlug('lantern-deck');
  const fishing = productBySlug('pied-marin');
  const duels = comingAddons[0];
  const all = [...products.filter(product => product.slug !== 'pied-marin'), fishing];
  const productTile = product => tile(lang, {
    href: at(lang, `/${product.slug}/`), theme: product.theme, label: escape(product.category[lang]), title: escape(product.name), icon: '',
    text: product.tagline[lang], status: product.statuses.map(([kind, what]) => `<span class="badge badge-${kind}">${escape(what[lang])} <b>${escape(statusLabels[kind][lang])}</b></span>`).join(''),
    media: `<div class="tile-media">${image(product.shots.find(shot => shot.frame === 'wide'), lang, false, false)}</div>`
  });
  const addonIcons = addons.map(addon => addon.image ? `<img src="/assets/${addon.image}" width="40" height="40" alt="">` : `<span class="initial" aria-hidden="true">${addon.name[0]}</span>`).join('');
  return layout(lang, '/', { description: t.description, body: `<main id="main">
    <section class="intro">
      <div class="shell intro-inner">
        <div class="intro-text">
          <p class="label">${t.role}</p>
          <h1>${t.heroTitle}</h1>
          <p class="intro-copy">${t.intro}</p>
          <div class="actions"><a class="button" href="#products">${t.explore} <span aria-hidden="true">↓</span></a><a class="button button-outline" href="${discord}">Discord ${external}</a></div>
        </div>
        <nav class="index" aria-labelledby="index-title">
          <p class="label" id="index-title">${t.index}</p>
          <ol>${all.map((product, index) => indexRow(product, lang, index)).join('')}
            <li><a class="index-row" href="${at(lang, '/addons/')}"><span class="num">${number(all.length)}</span><img src="/assets/catchkeeper.png" width="40" height="40" alt=""><span class="index-text"><strong>${t.addonsTitle}</strong><small>${addons.length} ${t.addonsCount}</small></span><span class="dots"><span class="dot dot-live" title="${statusLabels.live[lang]}"></span><span class="dot dot-coming" title="${escape(duels.name)} · ${statusLabels.coming[lang]}"></span></span><span class="go" aria-hidden="true">→</span></a></li>
          </ol>
          <p class="legend"><span><span class="dot dot-live"></span>${statusLabels.live[lang]}</span><span><span class="dot dot-testing"></span>${statusLabels.testing[lang]}</span><span><span class="dot dot-coming"></span>${statusLabels.coming[lang]}</span></p>
        </nav>
      </div>
    </section>
    <section class="section" id="products" aria-labelledby="products-title">
      <div class="shell">
        <div class="section-head">${label(0, t.apps)}<h2 id="products-title">${t.appsIntro}</h2></div>
        <div class="panels">${featured.map((product, index) => panel(product, lang, index)).join('')}</div>
      </div>
    </section>
    <section class="section" id="more" aria-labelledby="more-title">
      <div class="shell">
        <div class="section-head">${label(1, t.moreWork)}<h2 id="more-title">${t.moreIntro}</h2></div>
        <div class="tiles">
          ${productTile(lantern)}
          ${productTile(fishing)}
          ${tile(lang, { href: at(lang, '/addons/'), label: 'World of Warcraft · CurseForge', title: t.addonsTitle, icon: '', text: t.addonsCard,
            status: `<span class="badge badge-live">${addons.length} addons <b>${statusLabels.live[lang]}</b></span><span class="badge badge-coming">${escape(duels.name)} <b>${statusLabels.coming[lang]}</b></span>`,
            media: `<div class="tile-media icons">${addonIcons}<img src="/assets/${duels.image}" width="40" height="40" alt=""></div>` })}
        </div>
      </div>
    </section>
    <section class="section" id="about" aria-labelledby="about-title">
      <div class="shell split">
        <div>${label(2, t.about)}<h2 id="about-title">${t.aboutTitle}</h2></div>
        <div><p class="bio">${t.bio}</p><p><a class="text-link" href="${at(lang, '/about/')}">${t.aboutMore} ${arrow}</a></p></div>
      </div>
    </section>
    <section class="section" id="contact" aria-labelledby="contact-title">
      <div class="shell">
        <div class="contact">
          <div><h2 id="contact-title">${t.contactTitle}</h2><p>${t.contactCopy}</p></div>
          <div class="actions">${button(discord, t.discordLink)}${button(github, 'GitHub', true)}${button(at(lang, '/contact/'), t.contact, true)}</div>
        </div>
      </div>
    </section>
  </main>` });
}

function steps(list, lang) {
  return `<ol class="steps">${list.map(step => `<li>${step[lang]}</li>`).join('')}</ol>`;
}

function block(id, index, title, content) {
  return `<section class="block" id="${id}" aria-labelledby="${id}-title">
        <header class="block-head">${label(index, '')}<h2 id="${id}-title">${title}</h2></header>
        <div class="block-body">${content}</div>
      </section>`;
}

function productHero(lang, { crumb, eyebrow = '', name, icon = '', badgeHtml = '', tagline = '', summary = '', actions = '', media = '' }) {
  return `<section class="band${media ? '' : ' no-media'}">
      <div class="shell band-inner">
        <div class="band-text">
          ${crumb}
          ${eyebrow ? `<p class="label">${eyebrow}</p>` : ''}
          <div class="product-name">${icon}<h1>${name}</h1></div>
          ${badgeHtml}
          ${tagline ? `<p class="tagline">${tagline}</p>` : ''}
          ${summary ? `<p class="summary">${summary}</p>` : ''}
          ${actions ? `<div class="actions">${actions}</div>` : ''}
        </div>
        ${media}
      </div>
    </section>`;
}

export function renderProduct(slug, lang) {
  const t = copy[lang];
  const product = productBySlug(slug);
  const path = `/${slug}/`;
  const resolve = href => isExternal(href) || href.startsWith('/') ? (href.startsWith('/') && !href.startsWith(goldCandleApp) ? at(lang, href) : href) : at(lang, path) + href;
  const phones = product.shots.filter(shot => shot.frame === 'phone').slice(0, 2);
  const media = phones.length
    ? `<div class="band-media">${phones.map((shot, index) => framed(shot, lang, index === 0)).join('')}</div>`
    : product.shots.length ? `<div class="band-media wide">${framed(product.shots[0], lang, true)}</div>` : '';
  const sections = [
    product.shots.length && ['screenshots', t.screenshots, `<div class="gallery">${product.shots.map(shot => `<figure class="is-${shot.frame}">${framed(shot, lang)}<figcaption>${escape(shot.caption[lang])}</figcaption></figure>`).join('')}</div>`],
    ['features', t.features, `<div class="feature-list">${product.features.map(([title, text]) => `<div class="feature"><h3>${title[lang]}</h3><p>${text[lang]}</p></div>`).join('')}</div>`],
    product.install.length && ['install', t.install, `<div class="install-list">${product.install.map(platform => `<article class="platform${platform.image ? '' : ' no-image'}">
          <div>
            <div class="platform-head"><h3>${platform.title[lang]}</h3><span class="badge badge-${platform.status}"><b>${statusLabels[platform.status][lang]}</b></span></div>
            ${steps(platform.steps, lang)}
            ${platform.more ? `<p class="note">${platform.more[lang]}</p>` : ''}
          </div>
          ${platform.image ? `<figure>${framed(platform.image, lang)}<figcaption>${escape(platform.image.caption[lang])}</figcaption></figure>` : ''}
        </article>`).join('')}</div>`],
    ['guides', t.guides, `<div class="guide-grid">${product.guides.map(guide => `<article class="guide"><h3>${guide.title[lang]}</h3>${steps(guide.steps, lang)}</article>`).join('')}</div>${product.more ? `<p class="note">${product.more[lang]}</p>` : ''}`]
  ].filter(Boolean);
  const body = `<main id="main">
    ${productHero(lang, {
      crumb: `<a class="crumb" href="${at(lang, '/')}#products"><span aria-hidden="true">←</span> ${t.allProducts}</a>`,
      eyebrow: escape(product.category[lang]), name: escape(product.name),
      icon: product.icon ? `<img src="/assets/products/${product.icon}" width="72" height="72" alt="">` : '',
      badgeHtml: badges(product, lang), tagline: product.tagline[lang], summary: product.summary[lang],
      actions: product.links.map(link => button(resolve(link.href), link.label[lang], !link.primary)).join(''), media
    })}
    <nav class="page-nav" aria-label="${escape(product.name)}"><div class="shell">${sections.map(([id, title], index) => `<a href="#${id}"><span class="num">${number(index)}</span> ${title}</a>`).join('')}</div></nav>
    <div class="shell blocks">
      ${sections.map(([id, title, content], index) => block(id, index, title, content)).join('\n      ')}
    </div>
  </main>`;
  return layout(lang, path, { title: `${product.name} — ${product.category[lang]}`, description: product.tagline[lang].replace(/<[^>]+>/g, ''), theme: product.theme, body });
}

export function renderGoblinTesters(lang) {
  const t = copy[lang];
  const product = productBySlug('goldcandle');
  const body = `<main id="main">
    ${productHero(lang, {
      crumb: `<a class="crumb" href="${at(lang, '/goldcandle/')}"><span aria-hidden="true">←</span> GoldCandle</a>`,
      eyebrow: 'GoldCandle · Android', name: t.testersTitle,
      icon: `<img src="/assets/products/${product.icon}" width="72" height="72" alt="">`,
      badgeHtml: `<div class="badges"><span class="badge badge-testing">Android <b>${statusLabels.testing[lang]}</b></span></div>`,
      tagline: t.testersIntro,
      media: `<div class="band-media">${framed(product.shots[2], lang, true)}${framed(product.shots[1], lang, true)}</div>`
    })}
    <div class="shell blocks">
      ${block('steps', 0, t.testersSteps, `<ol class="big-steps">${goblinTesterSteps.slice(0, 3).map(step => `<li>${step[lang]}</li>`).join('')}</ol>
        <p class="note">${goblinTesterSteps[3][lang]} ${t.testersHelp} <a href="${discord}">Discord</a>.</p>`)}
      ${block('web', 1, t.testersWeb, `<div class="actions">${button(goldCandleApp, t.openApp)}${button(at(lang, '/goldcandle/'), product.name, true)}</div>`)}
    </div>
  </main>`;
  return layout(lang, '/goldcandle/testers/', { title: t.testersTitle, description: t.testersIntro, theme: 'goblin', body });
}

function addonCard(addon, lang, coming = false) {
  const t = copy[lang];
  return `<article class="addon" id="${addon.slug}">
    ${addon.image ? `<img src="/assets/${addon.image}" width="48" height="48" alt="" loading="lazy">` : `<span class="addon-initial" aria-hidden="true">${addon.name[0]}</span>`}
    <div><h3>${escape(addon.name)}</h3><p>${escape(addon[lang])}</p>
      ${coming ? `<span class="badge badge-coming"><b>${statusLabels.coming[lang]}</b></span>` : `<a class="text-link" href="https://www.curseforge.com/wow/addons/${addon.slug}">${t.getAddon} ${external}</a>`}</div>
  </article>`;
}

export function renderAddons(lang) {
  const t = copy[lang];
  const body = `<main id="main">
    ${productHero(lang, {
      crumb: `<a class="crumb" href="${at(lang, '/')}#more"><span aria-hidden="true">←</span> ${t.allProducts}</a>`,
      eyebrow: 'World of Warcraft · CurseForge', name: t.addonsTitle,
      badgeHtml: `<div class="badges"><span class="badge badge-live">${addons.length} addons <b>${statusLabels.live[lang]}</b></span>${comingAddons.map(addon => `<span class="badge badge-coming">${escape(addon.name)} <b>${statusLabels.coming[lang]}</b></span>`).join('')}</div>`,
      tagline: t.addonsIntro
    })}
    <div class="shell blocks">
      ${block('catalog', 0, `${addons.length} ${t.addonsCount}`, `<div class="addon-grid">${addons.map(addon => addonCard(addon, lang)).join('')}</div>`)}
      ${block('coming', 1, t.comingTitle, `<div class="addon-grid">${comingAddons.map(addon => addonCard(addon, lang, true)).join('')}</div>`)}
      ${block('install', 2, t.install, `<div class="guide-grid">
          <article class="guide"><h3>${t.curseforge}</h3>${steps(addonInstall.curseforge(lang === 'fr' ? 'le nom de l’addon' : 'the addon’s name'), lang)}</article>
          <article class="guide"><h3>${t.manual}</h3>${steps(addonInstall.manual, lang)}</article>
        </div>`)}
    </div>
  </main>`;
  return layout(lang, '/addons/', { title: t.addonsTitle, description: t.addonsIntro, body });
}

// The way to turn ads off (no close button on ads). The messages show through the address (#removed...), without script.
export function renderRemoveAds(lang) {
  const t = copy[lang];
  const r = t.removeAds_;
  const path = at(lang, '/remove-ads/');
  const notice = id => `<p class="notice" id="${id}" role="status">${r[id]}</p>`;
  return layout(lang, '/remove-ads/', { title: t.removeAds, description: r.description, consent: false, body: `<main id="main" class="shell text-page">
    <h1>${t.removeAds}</h1><p>${r.lead}</p>
    ${['removed', 'shown', 'invalid', 'unavailable'].map(notice).join('')}
    <section aria-labelledby="remove-how"><h2 id="remove-how">${r.howHeading}</h2><ol>${r.how.map(step => `<li>${step}</li>`).join('')}</ol></section>
    <section aria-labelledby="remove-code"><h2 id="remove-code">${r.codeHeading}</h2>
      <form class="code-form" method="post" action="${path}"><label for="code">${r.codeLabel}</label> <input id="code" name="code" maxlength="30" autocomplete="off" autocapitalize="characters" placeholder="KC-XXXX-XXXX-XXXX-XXXX" required> <button class="button" type="submit">${r.codeButton}</button></form>
      <form class="code-form" method="post" action="${path}"><input type="hidden" name="action" value="show"><button class="button button-outline" type="submit">${r.showButton}</button></form></section>
    <section aria-labelledby="remove-know"><h2 id="remove-know">${r.knowHeading}</h2>${list(r.know)}
      <p><a class="text-link" href="${at(lang, '/privacy/')}">${t.privacy} ${arrow}</a></p></section>
  </main>` });
}

export function renderPrivacy(lang) {
  const t = copy[lang];
  return layout(lang, '/privacy/', { title: t.privacy, description: t.privacyDescription, consent: false, body: `<main id="main" class="shell text-page">
    <h1>${t.privacy}</h1><p>${t.privacyDescription}</p>
    <section aria-labelledby="${t.adsAnchor}">
      <h2 id="${t.adsAnchor}">${t.adsHeading}</h2>
      <p>${t.adsIntro}</p><ul><li>${t.adsAccept}</li><li>${t.adsDecline}</li></ul>
      <p>${t.adsChange}</p>
      <p><a class="text-link" href="https://policies.google.com/technologies/partner-sites?hl=${lang}">${t.googlePrivacy} ${external}</a></p>
    </section>
    ${[['cookies', 'cookiesHeading', 'cookiesAnchor'], ['optOut', 'optOutHeading', 'optOutAnchor'], ['pages', 'pagesHeading', 'pagesAnchor'], ['store', 'storeHeading', 'storeAnchor'], ['host', 'hostHeading', 'hostAnchor'], ['links', 'linksHeading', 'linksAnchor']].map(([body, heading, anchor]) => {
      const x = t.privacySections;
      const text = Array.isArray(x[body]) ? x[body].map(paragraph => `<p>${paragraph}</p>`).join('') : `<p>${x[body]}</p>`;
      return `<section aria-labelledby="${x[anchor]}"><h2 id="${x[anchor]}">${x[heading]}</h2>${text}</section>`;
    }).join('\n    ')}
    <section aria-labelledby="privacy-contact"><h2 id="privacy-contact">${t.contact}</h2>
      <p>${t.privacyContact} <strong>Kevin Caron</strong>.</p>
      <p><a class="text-link" href="${discord}">${t.discordLink} ${external}</a></p>
    </section>
  </main>` });
}

export function renderGoldlinePrivacy(lang) {
  const t = copy[lang];
  const section = (id, heading, body) => `<section aria-labelledby="${id}"><h2 id="${id}">${heading}</h2>${body}</section>`;
  return layout(lang, '/goldline/privacy/', { title: t.goldlinePrivacyTitle, description: t.goldlinePrivacyDescription, theme: 'goblin', consent: false, body: `<main id="main" class="shell text-page">
    <a class="crumb" href="${at(lang, '/goldcandle/')}"><span aria-hidden="true">←</span> GoldCandle</a>
    <h1>${t.goldlinePrivacyTitle}</h1><p>${t.goldlinePrivacyDescription}</p>
    ${section('goldline-collect', t.gpCollectHeading, `<p>${t.gpCollect}</p>`)}
    ${section('goldline-ads', t.gpAdsHeading, t.gpAds)}
    ${section('goldline-remove-ads', t.gpRemoveAdsHeading, t.gpRemoveAds)}
    ${section('goldline-shows', t.gpShowsHeading, t.gpShows)}
    ${section('goldline-device', t.gpDeviceHeading, `<p>${t.gpDevice}</p>`)}
    ${section('goldline-network', t.gpNetworkHeading, `<p>${t.gpNetwork}</p><ul><li>${t.gpNetworkPrices}</li><li>${t.gpNetworkShows}</li><li>${t.gpNetworkIcons}</li><li>${t.gpNetworkUpdates}</li></ul><p>${t.gpNetworkNote}</p>`)}
    ${section('goldline-feedback', t.gpFeedbackHeading, `<ul><li>${t.gpFeedback}</li><li>${t.gpRatings}</li><li>${t.gpSharing}</li></ul>`)}
    ${section('goldline-notifications', t.gpNotificationsHeading, `<p>${t.gpNotifications}</p>`)}
    ${section('goldline-children', t.gpChildrenHeading, `<p>${t.gpChildren}</p>`)}
    ${section('goldline-contact', t.contact, `<p>${t.gpContact} <strong>Kevin Caron</strong>.</p><p><a class="text-link" href="${discord}">${t.discordLink} ${external}</a></p><p>${t.gpUpdated}</p>`)}
  </main>` });
}

// GoldCandle Market News terms and privacy policy (the addresses on the TikTok and Google app listings).
export function renderNewsLegal(lang, kind) {
  const t = copy[lang];
  const n = newsLegal[lang];
  const doc = n[kind];
  const path = kind === 'terms' ? newsTermsPath : newsPrivacyPath;
  const otherKind = kind === 'terms' ? 'privacy' : 'terms';
  const otherPath = kind === 'terms' ? newsPrivacyPath : newsTermsPath;
  const sections = doc.sections.map(([id, heading, paragraphs]) =>
    `<section aria-labelledby="${id}"><h2 id="${id}">${heading}</h2>${paragraphs.map(text => `<p>${text}</p>`).join('')}</section>`).join('\n    ');
  return layout(lang, path, { title: doc.title, description: doc.description, theme: 'goblin', consent: false, body: `<main id="main" class="shell text-page">
    <a class="crumb" href="${at(lang, '/goldcandle/')}"><span aria-hidden="true">←</span> ${n.crumb}</a>
    <h1>${doc.title}</h1><p>${doc.description}</p>
    ${sections}
    <section aria-labelledby="news-${kind}-contact"><h2 id="news-${kind}-contact">${n.contact}</h2>
      <p>${n.contactText}</p>
      <p><a class="text-link" href="${at(lang, '/contact/')}">${n.contactPage} ${arrow}</a> · <a class="text-link" href="${discord}">${n.discord} ${external}</a></p>
      <p><a class="text-link" href="${at(lang, otherPath)}">${n.other[otherKind]} ${arrow}</a></p>
      <p>${n.updated}</p>
    </section>
  </main>` });
}

const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

export function renderAbout(lang) {
  const t = copy[lang];
  const a = t.about_;
  const productList = products.map(product => `<a class="text-link" href="${at(lang, `/${product.slug}/`)}">${escape(product.name)}</a>: ${a.products[product.slug]}`);
  return layout(lang, '/about/', { title: t.about, description: a.description, body: `<main id="main" class="shell text-page">
    <h1>${t.aboutPageTitle}</h1><p>${a.lead}</p>
    <section aria-labelledby="about-who"><h2 id="about-who">${a.whoHeading}</h2>${a.who.map(text => `<p>${text}</p>`).join('')}</section>
    <section aria-labelledby="about-make"><h2 id="about-make">${a.makeHeading}</h2><p>${a.makeIntro}</p>${list([...productList, `<a class="text-link" href="${at(lang, '/addons/')}">${t.addonsTitle}</a>: ${a.addons}`])}</section>
    <section aria-labelledby="about-how"><h2 id="about-how">${a.howHeading}</h2>${a.how.map(text => `<p>${text}</p>`).join('')}</section>
    <section aria-labelledby="about-money"><h2 id="about-money">${a.moneyHeading}</h2>${a.money.map(text => `<p>${text}</p>`).join('')}</section>
    <section aria-labelledby="about-guides"><h2 id="about-guides">${a.guidesHeading}</h2><p>${a.guides} <a class="text-link" href="${at(lang, '/articles/')}">${t.articlesTitle} ${arrow}</a></p></section>
    <section aria-labelledby="about-fan"><h2 id="about-fan">${a.fanHeading}</h2><p>${a.fan}</p></section>
    <section aria-labelledby="about-reach"><h2 id="about-reach">${t.contact}</h2><p>${a.reach} <a class="text-link" href="${at(lang, '/contact/')}">${t.contact} ${arrow}</a></p></section>
  </main>` });
}

export function renderContact(lang) {
  const t = copy[lang];
  const c = t.contact_;
  return layout(lang, '/contact/', { title: t.contact, description: c.description, body: `<main id="main" class="shell text-page">
    <h1>${t.contactPageTitle}</h1><p>${c.lead}</p>
    <section aria-labelledby="contact-fastest"><h2 id="contact-fastest">${c.fastHeading}</h2><p>${c.fast}</p>
      <p><a class="text-link" href="${discord}">${t.discordLink} ${external}</a></p></section>
    <section aria-labelledby="contact-code"><h2 id="contact-code">${c.codeHeading}</h2><p>${c.code}</p>
      <p><a class="text-link" href="${github}">GitHub ${external}</a></p></section>
    <section aria-labelledby="contact-follow"><h2 id="contact-follow">${c.followHeading}</h2><p>${c.followCopy}</p>
      <p>${socials.map(social => `<a class="text-link" href="${social.url}" rel="noopener">${social.name} ${external}</a>`).join(' · ')}</p></section>
    <section aria-labelledby="contact-topic"><h2 id="contact-topic">${c.topicHeading}</h2>${list(c.topics)}</section>
    <section aria-labelledby="contact-privacy"><h2 id="contact-privacy">${c.privacyHeading}</h2><p>${c.privacy} <a class="text-link" href="${at(lang, '/privacy/')}">${t.privacy} ${arrow}</a></p></section>
    <section aria-labelledby="contact-write"><h2 id="contact-write">${c.writeHeading}</h2><p>${c.write}</p></section>
  </main>` });
}

function articleText(item, lang) {
  return item[lang].sections.map(([heading, blocks]) => `<section><h2>${heading}</h2>${blocks.map(blockItem =>
    Array.isArray(blockItem) ? list(blockItem[1]) : `<p>${blockItem}</p>`).join('')}</section>`).join('\n    ');
}

export function renderArticles(lang) {
  const t = copy[lang];
  return layout(lang, '/articles/', { title: t.articlesTitle, description: t.articlesDescription, body: `<main id="main" class="shell text-page">
    <h1>${t.articlesTitle}</h1><p>${t.articlesLead}</p>
    ${articles.map(item => `<article aria-labelledby="a-${item.slug}"><h2 id="a-${item.slug}"><a class="text-link" href="${at(lang, `/articles/${item.slug}/`)}">${escape(item[lang].title)}</a></h2><p>${escape(item[lang].description)}</p></article>`).join('\n    ')}
  </main>` });
}

export function renderArticle(slug, lang) {
  const t = copy[lang];
  const item = articles.find(entry => entry.slug === slug);
  const product = productBySlug(item.related);
  const others = articles.filter(entry => entry.slug !== slug).slice(0, 3);
  return layout(lang, `/articles/${slug}/`, { title: item[lang].title, description: item[lang].description, body: `<main id="main" class="shell text-page">
    <a class="crumb" href="${at(lang, '/articles/')}"><span aria-hidden="true">←</span> ${t.articlesTitle}</a>
    <h1>${escape(item[lang].title)}</h1><p>${item[lang].intro}</p>
    ${articleText(item, lang)}
    <section aria-labelledby="related"><h2 id="related">${t.articleRelated}</h2>
      <p>${t.articleRelatedText} <a class="text-link" href="${at(lang, `/${product.slug}/`)}">${escape(product.name)} ${arrow}</a></p>
      ${list(others.map(entry => `<a class="text-link" href="${at(lang, `/articles/${entry.slug}/`)}">${escape(entry[lang].title)}</a>`))}
    </section>
  </main>` });
}

export function renderPage(path, lang) {
  if (path === '/') return renderHome(lang);
  if (path === '/about/') return renderAbout(lang);
  if (path === '/contact/') return renderContact(lang);
  if (path === '/articles/') return renderArticles(lang);
  if (path.startsWith('/articles/')) return renderArticle(path.split('/')[2], lang);
  if (path === '/addons/') return renderAddons(lang);
  if (path === '/privacy/') return renderPrivacy(lang);
  if (path === '/remove-ads/') return renderRemoveAds(lang);
  if (path === '/goldline/privacy/') return renderGoldlinePrivacy(lang);
  if (path === newsTermsPath) return renderNewsLegal(lang, 'terms');
  if (path === newsPrivacyPath) return renderNewsLegal(lang, 'privacy');
  if (path === '/goldcandle/testers/') return renderGoblinTesters(lang);
  return renderProduct(path.slice(1, -1), lang);
}
