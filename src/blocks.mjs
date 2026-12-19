// Shared page sections built from config.mjs and news.mjs.
import { site, expansions, publicBundles as bundles, expansion, winter } from './config.mjs';
import { allNews } from './steam-news.mjs';
import { art, image, hasImage, icon, button, steamButton, status } from './components.mjs';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const shortDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${months[m - 1]} ${d}, ${y}`; };

export const expansionCard = (item) => {
  const actions = item.status === 'available'
    ? (item.store ? steamButton(item.store, 'Buy on Steam', { className: 'button-small' }) : '') + (item.href ? `<a class="text-link" href="${item.href}">${item.action} ${icon('arrow')}</a>` : '')
    : steamButton(item.store, item.action, { secondary: true, className: 'button-small' });
  const when = item.status === 'coming' ? (item.target ? `<p class="expansion-when">Targeting <time datetime="${item.target.iso}">${item.target.label}</time></p>` : '') : (item.included ? `<p class="expansion-when">${item.included}</p>` : (item.released ? `<p class="expansion-when">Released <time datetime="${item.released.iso}">${item.released.label}</time></p>` : '<p class="expansion-when">Release date to be announced</p>'));
  return `<article class="expansion-card reveal" data-accent="${item.accent}"><div class="expansion-card-art">${art(item.art, item.artAlt, { fallbackImage: item.fallbackArt, title: item.name, kicker: item.inspiration, accent: item.accent, sizes: '(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 25vw' })}</div><div class="expansion-card-body">${status(item.status, item.label)}<h3>${item.name}</h3><p class="expansion-kicker">${item.inspiration}</p><p>${item.summary}</p>${when}<div class="card-actions">${actions}</div></div></article>`;
};
export const expansionGrid = () => `<div class="expansion-grid">${expansions.map(expansionCard).join('')}</div>`;

export const newsCard = (item, { headingLevel = 3 } = {}) => {
  const artName = hasImage(item.art) ? item.art : (item.fallback && hasImage(item.fallback) ? item.fallback : item.art);
  const scheduled = item.status === 'scheduled';
  // A dated event updates its own tag in the visitor's browser (site.js): Upcoming, On now, then archived.
  const event = item.startsAt && item.endsAt ? ` data-news-start="${item.startsAt}" data-news-end="${item.endsAt}"` : '';
  return `<article class="news-card reveal" id="news-${item.id}"${event}><a class="news-card-link" href="${item.link}" target="_blank" rel="noopener noreferrer"><div class="news-card-art">${art(artName, '', { title: item.title, kicker: item.category, ratio: '16 / 9', sizes: '(max-width: 760px) 100vw, 33vw' })}${scheduled ? '<span class="media-tag media-tag-gold" data-news-tag>Upcoming</span>' : ''}</div><div class="news-card-body"><p class="news-meta"><span>${item.category}</span><time datetime="${item.date}">${item.dateLabel}</time></p><h${headingLevel}>${item.title}</h${headingLevel}><p>${item.summary}</p><span class="text-link">${item.linkLabel} ${icon('external')}<span class="visually-hidden"> (opens in a new tab)</span></span></div></a></article>`;
};
export const latestNews = (count = 3) => `<div class="news-grid">${allNews.slice(0, count).map((item) => newsCard(item)).join('')}</div>`;

const tick = '<svg class="tick" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m5 12 4 4 10-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const bundleSection = () => `<div class="bundle-grid${bundles.length === 1 ? ' is-single' : ''}">${bundles.map((bundle) => `<article class="bundle-card reveal${bundle.status === 'available' ? ' is-available' : ''}"><div class="bundle-art">${art(bundle.art, `${bundle.name} artwork`, { title: bundle.shortName || bundle.name, kicker: 'Bundle', accent: 'bundle', ratio: '616 / 353', sizes: '(max-width: 900px) 100vw, 33vw' })}</div><div class="bundle-body">${status(bundle.status, bundle.label)}<h3>${bundle.name}</h3><p class="bundle-count">MegaBlast Mayhem + ${bundle.includes.length - 1} expansion${bundle.includes.length > 2 ? 's' : ''}</p><ul class="bundle-includes">${bundle.includes.map((id) => `<li data-accent="${expansion(id).accent}">${id === 'verdantia' ? 'MegaBlast Mayhem with Verdantia' : expansion(id).name}</li>`).join('')}</ul>${bundle.url ? steamButton(bundle.url, `Buy ${bundle.name} on Steam`, { className: 'button-small' }) : '<p class="bundle-note">Not on sale yet. It will appear on Steam when it’s ready.</p>'}</div></article>`).join('')}</div>
${bundles.length > 1 ? `<div class="table-wrap reveal"><table class="compare-table"><caption>What each bundle includes</caption><thead><tr><th scope="col">Content</th>${bundles.map((bundle) => `<th scope="col">${bundle.name.replace(' Bundle', '')}<span>${bundle.label}</span></th>`).join('')}</tr></thead><tbody>${expansions.map((item) => `<tr><th scope="row" data-accent="${item.accent}">${item.id === 'verdantia' ? 'MegaBlast Mayhem (Verdantia)' : `${item.name} expansion`}</th>${bundles.map((bundle) => `<td>${bundle.includes.includes(item.id) ? `${tick}<span class="visually-hidden">Included</span>` : '<span aria-hidden="true">—</span><span class="visually-hidden">Not included</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
<p class="fine-print">Prices and discounts are shown on Steam and can change, so they aren’t listed here.${bundles.some((bundle) => !bundle.url) ? ' Bundles marked “Not yet available” can’t be bought yet.' : ''}</p>`;

export const deckSection = () => `<div class="deck-layout reveal">${hasImage('steam-deck-update') ? `<figure class="deck-banner">${image('steam-deck-update', 'MegaBlast Mayhem Steam Deck update artwork: fighters around a Steam Deck showing the game', { sizes: '(max-width: 1200px) 100vw, 1200px' })}</figure>` : ''}<div><p class="eyebrow">Steam Deck &amp; Steam hardware</p><h2 id="steam-deck-heading">Developer-tested on Steam Deck OLED.</h2><p class="lede">The studio has played and tested MegaBlast Mayhem on a physical Steam Deck OLED through Proton, including the controls, menus, touchscreen and text size.</p><p>Valve hasn’t reviewed the game for Steam Deck yet, so its official compatibility rating is still <strong>Unknown</strong>. We’ll share any change once Steam shows it.</p>${site.deckAnnouncement ? button(site.deckAnnouncement, 'Read the Steam Deck announcement', { external: true, secondary: true }) : ''}</div><dl class="deck-facts"><div><dt>Tested hardware</dt><dd>Steam Deck OLED (physical device) through Proton</dd></div><div><dt>Official Steam Deck rating</dt><dd>Unknown, not yet reviewed by Valve</dd></div><div><dt>Steam Machine</dt><dd>Not tested on physical hardware</dd></div><div><dt>Progress between devices</dt><dd>Steam Cloud saves are supported. Not every cross-device case has been confirmed yet.</dd></div></dl></div>`;

// Seasonal event panel. Worded so it stays true before and during the event; remove it from the pages after it ends.
// The Winter Celebration shows until winter.endsAt. After that, site.js swaps in the standard
// Verdantia Remastered panel in the visitor's browser, so the site needs no redeploy on January 5.
// Without JavaScript the Winter panel stays visible, which is the right content during the event.
export const seasonalSection = ({ headingId = 'winter-title', standard = true } = {}) => {
  const verdantia = expansion('verdantia');
  const padmara = expansion('padmara');
  const sylvaria = expansion('sylvaria');
  const explosive = bundles.find((bundle) => bundle.status === 'available' && bundle.url);
  const featured = [
    `<li data-accent="verdantia"><strong>MegaBlast Mayhem</strong><span>${verdantia.edition}, version ${site.version}</span></li>`,
    padmara.status === 'available' ? `<li data-accent="padmara"><strong>${padmara.edition}</strong><span>Available now on Steam</span></li>` : '',
    explosive ? `<li data-accent="bundle"><strong>${explosive.name}</strong><span>The game and Padmara in one purchase</span></li>` : '',
    sylvaria.status === 'available' ? `<li data-accent="sylvaria"><strong>${sylvaria.edition}</strong><span>Available now on Steam</span></li>` : (sylvaria.target ? `<li data-accent="sylvaria"><strong>${sylvaria.edition}</strong><span>Targeting ${sylvaria.target.label}, subject to final testing</span></li>` : ''),
  ].join('');
  return `<div class="season-switch" data-season-start="${winter.start}" data-season-end="${winter.endsAt}">
  <section class="season" id="winter-celebration" data-season="event" aria-labelledby="${headingId}">
    ${hasImage('winter-background') ? `<div class="season-backdrop" aria-hidden="true">${image('winter-background', '', { sizes: '100vw' })}</div>` : ''}
    <div class="container">
      ${hasImage('winter-celebration-banner') ? `<figure class="season-banner reveal">${image('winter-celebration-banner', 'Verdantia Winter Celebration, December 17 to January 4: three MegaBlast Mayhem fighters ready for battle in a snowy festival arena under fireworks', { className: 'season-banner-wide', sizes: '(max-width: 1240px) 100vw, 1200px' })}${hasImage('winter-celebration-2026') ? image('winter-celebration-2026', 'Verdantia Winter Celebration, December 17 to January 4: three MegaBlast Mayhem fighters in a snowy festival arena', { className: 'season-banner-narrow', sizes: '100vw' }) : ''}</figure>` : ''}
      <div class="season-layout season-layout-event">
        <div class="season-copy reveal">
          <p class="eyebrow" data-season-eyebrow data-label-soon="Starts December 17 · Seasonal event" data-label-live="On now · Seasonal event">Seasonal event</p>
          <h2 id="${headingId}">Verdantia Winter Celebration</h2>
          <p class="season-dates"><time datetime="${winter.start}">December 17, 2026, 10 AM Pacific</time> to <time datetime="${winter.endsAt}">January 4, 2027, 10 AM Pacific</time></p>
          <p class="lede">Snow settles over the Verdantia arenas for the holidays, alongside the Steam Winter Sale.</p>
          <p>Steam shows current pricing and any discounts for your region.</p>
          <div class="actions">${steamButton(site.steam, 'See MegaBlast Mayhem on Steam')}${winter.announcement ? button(winter.announcement, 'Read the announcement', { external: true, secondary: true }) : ''}${sylvaria.store ? button(sylvaria.store, sylvaria.status === 'available' ? `Get ${sylvaria.name} on Steam` : `Wishlist ${sylvaria.name}`, { external: true, secondary: true }) : ''}</div>
        </div>
        <div class="season-featured reveal"><h3>Featured during the celebration</h3><ul>${featured}</ul></div>
      </div>
    </div>
  </section>
  ${standard ? `<section class="season season-standard" id="verdantia-remastered" data-season="standard" aria-labelledby="${headingId}-standard" hidden>
    ${hasImage('library-hero') ? `<div class="season-backdrop" aria-hidden="true">${image('library-hero', '', { sizes: '100vw' })}</div>` : ''}
    <div class="container season-layout">
      <div class="season-copy reveal">
        <p class="eyebrow">Free update · Version ${site.version}</p>
        <h2 id="${headingId}-standard">Verdantia Remastered</h2>
        <p class="lede">The original adventure, remastered for every player at no extra cost.</p>
        <p>24 updated music tracks, more efficient memory and soundtrack streaming, refined menus and touchscreen support.</p>
        <div class="actions">${steamButton(site.steam, 'Buy MegaBlast Mayhem on Steam')}${button('megablast-mayhem.html#verdantia', 'See what’s new', { secondary: true })}</div>
      </div>
      ${hasImage(verdantia.art) ? `<figure class="season-art reveal"><div class="framed-art">${image(verdantia.art, verdantia.artAlt, { sizes: '(max-width: 1000px) 100vw, 55vw' })}</div></figure>` : ''}
    </div>
  </section>` : ''}
</div>`;
};
