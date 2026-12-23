/* Générateur des pages légales (EN + FR) et du sitemap.
   Le dossier _build/ n'est pas publié par GitHub Pages (Jekyll ignore les dossiers en "_").
   Lancer : node _build/build.js   (depuis la racine du site)
   Les pages produites sont du HTML statique : on peut les relire et les modifier à la main,
   mais une nouvelle génération les écrase. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://karmaaoptimizer.com';
const STRIPE = 'https://buy.stripe.com/28EaEX6g1gVM2kmftp53O07';
const DISCORD = 'https://discord.gg/6hES7Hn3u7';
const TODAY = '2026-11-29';
const DATE = { en: 'November 29, 2026', fr: '29 novembre 2026' };
const CSSV = 27;

const LEGAL = require('./legal');

const T = {
  en: {
    locale: 'en_US', altLocale: 'fr_FR', home: '/', og: '/assets/og-en.jpg?v=60',
    skip: 'Skip to content', mainNav: 'Main navigation', footNav: 'Footer navigation', legalNav: 'Legal',
    nav: [['Features', '/#features'], ['Price', '/#offre'], ['FAQ', '/#faq']],
    buyTop: 'Buy · €30',
    footP: 'The Windows optimizer for gamers. 250 reversible settings, nothing injected.',
    footHelp: 'Help on Discord, 7 days a week', other: 'Version française', otherShort: 'FR', otherTitle: 'Version française',
    crumbHome: 'Home', updated: 'Updated',
    legal: [['Legal notice', 'legal-notice'], ['Terms of sale', 'terms'], ['Privacy policy', 'privacy'], ['Refund policy', 'refund'], ['Contact', 'contact']],
    legalTag: 'Legal',
  },
  fr: {
    locale: 'fr_FR', altLocale: 'en_US', home: '/fr/', og: '/assets/og-fr.jpg?v=60',
    skip: 'Aller au contenu', mainNav: 'Navigation principale', footNav: 'Navigation du pied de page', legalNav: 'Informations légales',
    nav: [['Fonctionnalités', '/fr/#features'], ['Prix', '/fr/#offre'], ['FAQ', '/fr/#faq']],
    buyTop: 'Acheter · 30 €',
    footP: 'L’optimiseur Windows pour les joueurs. 250 réglages réversibles, rien d’injecté.',
    footHelp: 'De l’aide sur Discord, 7 jours sur 7', other: 'English version', otherShort: 'EN', otherTitle: 'English version',
    crumbHome: 'Accueil', updated: 'Mis à jour le',
    legal: [['Mentions légales', 'mentions-legales'], ['CGV', 'cgv'], ['Confidentialité', 'confidentialite'], ['Remboursement', 'remboursement'], ['Contact', 'contact']],
    legalTag: 'Informations légales',
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const other = (l) => (l === 'en' ? 'fr' : 'en');
const legalPath = (l, slug) => (l === 'en' ? `/legal/${slug}/` : `/fr/legal/${slug}/`);

function header(l, altHref) {
  const t = T[l];
  return `<header class="top">
  <a href="${t.home}" class="logo" aria-label="KarmaaOptimizer"><img src="/assets/logo.png?v=3" alt="" width="30" height="30">Karmaa<b>Optimizer</b></a>
  <nav aria-label="${t.mainNav}">${t.nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="lang" href="${altHref}" hreflang="${other(l)}" lang="${other(l)}" title="${t.otherTitle}">${t.otherShort}</a>
  <a class="btn hide-sm" href="${STRIPE}" target="_blank" rel="noopener noreferrer"><span>${t.buyTop}</span></a>
</header>`;
}

function footer(l, altHref) {
  const t = T[l];
  return `<footer id="footer">
  <div class="foot-grid">
    <div class="foot-brand">
      <a href="${t.home}" class="logo"><img src="/assets/logo.png?v=3" alt="" width="30" height="30" loading="lazy">Karmaa<b>Optimizer</b></a>
      <p>${t.footP}</p>
    </div>
    <nav class="foot-nav" aria-label="${t.footNav}">${t.nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</nav>
    <nav class="foot-nav" aria-label="${t.legalNav}">${t.legal.map(([n, s]) => `<a href="${legalPath(l, s)}">${n}</a>`).join('')}</nav>
    <div class="foot-side">
      <a href="${DISCORD}" target="_blank" rel="noopener noreferrer">Discord</a>
      <span>${t.footHelp}</span>
      <a href="${altHref}" hreflang="${other(l)}" lang="${other(l)}">${t.other}</a>
    </div>
  </div>
  <div class="foot"><span>© 2026 KarmaaOptimizer</span><span><time datetime="${TODAY}">${t.updated} ${DATE[l]}</time></span></div>
</footer>`;
}

function layout(p) {
  const t = T[p.lang];
  const url = SITE + p.path;
  const alt = SITE + p.altPath;
  const en = p.lang === 'en' ? url : alt;
  const fr = p.lang === 'fr' ? url : alt;
  const ld = p.jsonld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': p.jsonld })}</script>\n` : '';
  return `<!doctype html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');if(a)try{localStorage.setItem('ko-lang',a.getAttribute('hreflang'))}catch(_){}});</script>
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="theme-color" content="#0b122a">
<meta name="color-scheme" content="dark">
<meta name="author" content="KarmaaOptimizer">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="fr" href="${fr}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${en}">
<meta property="og:type" content="website"><meta property="og:site_name" content="KarmaaOptimizer">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}${t.og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="KarmaaOptimizer">
<meta property="og:locale" content="${t.locale}"><meta property="og:locale:alternate" content="${t.altLocale}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(p.title)}"><meta name="twitter:description" content="${esc(p.desc)}"><meta name="twitter:image" content="${SITE}${t.og}">
<link rel="apple-touch-icon" href="/assets/logo.png?v=3">
<link rel="icon" href="/assets/logo.png?v=3">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?v=${CSSV}">
${ld}</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
${header(p.lang, p.altPath)}

<main id="main" class="doc-main">
${p.body}
</main>

${footer(p.lang, p.altPath)}
<script defer src="/js/checkout.js?v=3"></script>
<script defer src="/js/extras.js?v=4"></script>
<script defer src="/js/motion.js?v=2"></script>
</body>
</html>
`;
}

function crumbs(items) {
  // items : [[nom, chemin|null]]
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([n, h]) => (h ? `<li><a href="${h}">${n}</a></li>` : `<li aria-current="page">${n}</li>`)).join('')}</ol></nav>`;
  const ld = { '@type': 'BreadcrumbList', itemListElement: items.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, ...(h ? { item: SITE + h } : {}) })) };
  return { html, ld };
}

const out = [];
const stats = [];
function write(rel, html) {
  const file = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  out.push(rel);
}

/* ---------- Pages légales ---------- */
for (const page of LEGAL) {
  for (const l of ['en', 'fr']) {
    const c = page[l];
    const t = T[l];
    const p = legalPath(l, page.slug[l]);
    const cr = crumbs([[t.crumbHome, t.home], [c.h1, null]]);
    const body = `<article class="doc">
<header class="doc-head">
${cr.html}
<h1>${c.h1}</h1>
<p class="doc-meta"><span class="badge">${t.legalTag}</span><span class="badge">${t.updated} <time datetime="${TODAY}">${DATE[l]}</time></span></p>
</header>
${c.body}
</article>`;
    write(p.slice(1, -1), layout({ lang: l, path: p, altPath: legalPath(other(l), page.slug[other(l)]), title: c.title, desc: c.desc, jsonld: [cr.ld], body }));
    stats.push([p, c.title.length, c.desc.length]);
  }
}

/* ---------- Sitemap ---------- */
const HOME_DAY = '2026-12-23'; // dernière mise à jour des pages d'accueil (_build/home.js)
const pairs = [['/', '/fr/', 1.0, 0.9]];
for (const pg of LEGAL) pairs.push([legalPath('en', pg.slug.en), legalPath('fr', pg.slug.fr), 0.3, 0.3]);
const img = (l) => ['accueil-2', 'profils', 'jeux', 'cores', 'ventilateurs', 'hud'].map((n) => `<image:image><image:loc>${SITE}/assets/img/app/${l}/${n}.webp</image:loc></image:image>`).join('');
const alts = (en, fr) => `<xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/><xhtml:link rel="alternate" hreflang="fr" href="${SITE}${fr}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/>`;
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';
for (const [en, fr, pe, pf] of pairs) {
  const home = en === '/';
  const day = home ? HOME_DAY : TODAY;
  sm += `<url><loc>${SITE}${en}</loc><lastmod>${day}</lastmod><changefreq>monthly</changefreq><priority>${pe.toFixed(1)}</priority>${alts(en, fr)}${home ? img('en') : ''}</url>\n`;
  sm += `<url><loc>${SITE}${fr}</loc><lastmod>${day}</lastmod><changefreq>monthly</changefreq><priority>${pf.toFixed(1)}</priority>${alts(en, fr)}${home ? img('fr') : ''}</url>\n`;
}
sm += '</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);

console.log(`${out.length} pages écrites + sitemap.xml`);
for (const [p, tl, dl] of stats) console.log(`${p.padEnd(32)} title:${tl}${tl >= 60 ? '!!' : ''}  desc:${dl}${dl >= 155 ? '!!' : ''}`);
