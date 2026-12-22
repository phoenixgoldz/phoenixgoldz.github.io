import { site, navigation, footerGroups, expansion } from './config.mjs';
import { icon } from './components.mjs';

const sylvaria = expansion('sylvaria');
const external = ' target="_blank" rel="noopener noreferrer"';

export const brand = () => `<a class="brand" href="index.html" aria-label="PhoenixGold Game Studios home"><img src="assets/images/studio-emblem.webp" alt="" width="40" height="40"><span class="brand-word">PHOENIX<span class="brand-gold">GOLD</span><small>GAME STUDIOS</small></span></a>`;

// The announcement follows Sylvaria's status in config.mjs.
const announcement = () => sylvaria.status === 'available'
  ? `<aside class="announcement" aria-label="Announcement"><a href="megablast-mayhem.html#sylvaria"><span class="announcement-label">Out now</span><span>Sylvaria expansion · available now on Steam</span>${icon('arrow')}</a></aside>`
  : sylvaria.status === 'coming' && sylvaria.target
    ? `<aside class="announcement" aria-label="Announcement"><a href="megablast-mayhem.html#sylvaria"><span class="announcement-label">Coming soon</span><span>Sylvaria expansion · targeting ${sylvaria.target.short}</span>${icon('arrow')}</a></aside>`
    : '';

export const header = (active) => `<a class="skip-link" href="#main">Skip to content</a>${announcement()}<header class="site-header"><div class="container header-inner">${brand()}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-navigation"><span class="menu-lines" aria-hidden="true"></span><span data-menu-label>Menu</span></button><nav class="site-nav" id="site-navigation" aria-label="Primary"><ul>${navigation.map(([key, href, label]) => `<li><a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul><a class="nav-steam" href="${site.steam}"${external}>${icon('steam')}<span>Buy MegaBlast Mayhem</span><span class="visually-hidden"> on Steam (opens Steam in a new tab)</span></a></nav></div></header>`;

export const footer = () => `<footer class="site-footer"><div class="footer-glow" aria-hidden="true"></div><div class="container footer-grid"><div class="footer-brand">${brand()}<p>An independent studio making bright, characterful games for players who love to play together.</p><div class="footer-social"><a href="${site.steam}"${external}>${icon('steam')}<span>Steam store</span></a><a href="${site.community}"${external}>${icon('users')}<span>Steam community</span></a><a href="${site.news}"${external}>${icon('star')}<span>Steam news</span></a></div></div>${footerGroups.map(([title, links]) => `<div class="footer-links"><h2>${title}</h2><ul>${links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></div>`).join('')}</div><div class="container footer-bottom"><p>© 2026 PhoenixGold Game Studios. All rights reserved.</p><p>Steam and the Steam logo are trademarks of Valve Corporation. Eucalyptus Edge and MegaBlast Mayhem are trademarks of PhoenixGold Game Studios.</p></div></footer>`;

const organization = { '@type': 'Organization', '@id': `${site.url}/#studio`, name: site.name, url: `${site.url}/`, logo: `${site.url}/assets/images/studio-emblem.webp` };

export function layout(page) {
  const canonical = `${site.url}/${page.file === 'index.html' ? '' : page.file}`;
  const title = page.file === 'index.html' ? `${site.name} — ${page.title}` : `${page.title} — ${site.name}`;
  const esc = (text) => text.replace(/&(?![a-z]+;|#\d+;)/g, '&amp;');
  const ogImage = page.ogImage || 'og-megablast-mayhem.jpg';
  const schema = page.noindex ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, ...(page.schema ? page.schema(site) : [])] })}</script>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f0c14">
<meta name="color-scheme" content="dark">
<title>${esc(title)}</title>
<meta name="description" content="${page.description}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/images/${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${page.ogAlt || 'Eucalyptus Edge: MegaBlast Mayhem key art'}">
<meta name="twitter:card" content="summary_large_image">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/display-latin.woff2" as="font" type="font/woff2" crossorigin>
${page.preload ? `<link rel="preload" as="image" href="${page.preload.href}"${page.preload.srcset ? ` imagesrcset="${page.preload.srcset}" imagesizes="${page.preload.sizes || '100vw'}"` : ''} fetchpriority="high">\n` : ''}<link rel="stylesheet" href="assets/css/site.css">
<script src="assets/js/site.js" defer></script>
${schema}
</head>
<body class="page-${page.nav || page.slug || 'info'}">
${header(page.nav)}
<main id="main" tabindex="-1">${page.render(site)}</main>
${footer()}
<dialog class="lightbox" aria-label="Image gallery" data-lightbox><div class="lightbox-toolbar"><p data-lightbox-caption></p><form method="dialog"><button class="icon-button" aria-label="Close image">${icon('close')}</button></form></div><img data-lightbox-image src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><div class="lightbox-controls"><button class="button button-secondary" type="button" data-gallery-prev aria-label="Previous image">← Previous</button><span data-gallery-count></span><button class="button button-secondary" type="button" data-gallery-next aria-label="Next image">Next →</button></div></dialog>
</body>
</html>`;
}
