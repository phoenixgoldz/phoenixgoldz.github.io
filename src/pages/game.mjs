import { image, hasImage, art, icon, button, steamButton, sectionHeading, status, galleryItem, trailer } from '../components.mjs';
import { expansions, publicBundles } from '../config.mjs';
import { bundleSection, deckSection, seasonalSection } from '../blocks.mjs';

const features = [
  ['users', 'Up to 4 local players', 'Shared-screen battles on one PC. Everyone grabs a controller.'],
  ['robot', 'Solo against AI', 'Bots fill any empty seat, with four difficulties from Sprout to Legend.'],
  ['bolt', 'Versus', 'Set the rules, pick an arena and settle it.'],
  ['map', 'Region Tour', 'Battle across every region of Verdantia, one arena after another.'],
  ['shuffle', 'Random Arena', 'One button, one surprise arena, instant chaos.'],
  ['bomb', 'Chaos Bombs', 'Gravity, Chain, Ghost and MegaBlast bombs twist the rules mid-round.'],
  ['star', 'Seven power-ups', 'Bomb+, Fire, MAX, Speed, Pierce, Kick and Fuse.'],
  ['grid', 'Handcrafted arenas', '10 arenas across 5 regions in the base game.'],
  ['heart', 'Eight playable fighters', 'Pick a favourite and learn their rhythm.'],
  ['controller', 'Controller support', 'Full controller support, plus keyboard.'],
  ['trophy', '55 Steam achievements', 'Each one with its own artwork.'],
  ['cloud', 'Steam Cloud', 'Your progress is saved with Steam Cloud.'],
];
// Base-game screenshots: 1920×1080 in-game captures of Verdantia Remastered, listed in order.
// The section stays off the page until at least one file is in public/assets/images (then run `npm run art`).
// Promotional art never goes here. Expansion captures sit in their own expansion section below.
const screenshots = [
  ['verdantia-gameplay-arena', 'Four fighters battling in a Verdantia arena', 'Arena battle · Verdantia Remastered'],
  ['verdantia-chain-reaction', 'Chaos Bombs setting off a chain reaction of explosions', 'Chaos Bomb chain reaction · Verdantia Remastered'],
  ['verdantia-local-multiplayer', 'Four local players sharing one screen in a match', 'Local multiplayer · Verdantia Remastered'],
  ['verdantia-region-tour', 'The Region Tour map of Verdantia', 'Region Tour · Verdantia Remastered'],
  ['verdantia-fighter-select', 'The fighter selection screen', 'Fighter selection · Verdantia Remastered'],
  ['verdantia-remastered', 'The refreshed Verdantia Remastered menus and presentation', 'Remastered presentation · Verdantia Remastered'],
].filter(([name]) => hasImage(name));

// In-game captures from each expansion, shown inside that expansion's own section.
const expansionShots = {
  padmara: [
    ['padmara-gameplay', 'Four fighters battling in a Padmara arena', 'Gameplay · Padmara expansion'],
    ['lotus-gardens', 'A match in the Lotus Gardens arena', 'Lotus Gardens arena · Padmara expansion'],
  ],
  akatsura: [
    ['akatsura-gameplay', 'An Akatsura arena, captured in game', 'Akatsura arena · Akatsura expansion, coming soon', 'Coming soon'],
  ],
};

const expansionBand = (item, site) => {
  const actions = item.status === 'available'
    ? `${item.store ? steamButton(item.store, `Buy ${item.name} on Steam`) : steamButton(site.steam, 'Buy MegaBlast Mayhem')}${item.id === 'padmara' ? button('padmara.html', 'Explore Padmara', { secondary: true }) : item.id === 'verdantia' ? button('#verdantia', 'What’s new in Verdantia', { secondary: true }) : ''}`
    : steamButton(item.store, `Wishlist ${item.name} on Steam`, { secondary: item.status !== 'coming' });
  const when = item.status === 'coming' ? (item.target ? `Targeting <time datetime="${item.target.iso}">${item.target.label}</time>` : '') : item.status === 'development' ? 'Release date to be announced' : item.released ? `Released <time datetime="${item.released.iso}">${item.released.label}</time>` : 'Included with the base game';
  const shots = (expansionShots[item.id] || []).filter(([name]) => hasImage(name));
  const copy = {
    verdantia: 'The original adventure across Australia-inspired landscapes, from misty Eucalyptus Summit to the Sunbaked Outback. Verdantia Remastered refreshes its music, menus and performance for every player.',
    padmara: 'An India-inspired region of palaces, lotus gardens, waterways and festival streets. Four new fighters, five new arenas, new music and a new Region Tour.',
    sylvaria: 'A Celtic-inspired region of ancient forests, carved runes and glowing Waystones, available now on Steam.',
    akatsura: 'A Japanese-inspired region of festival nights, lantern-lit streets and playful yōkai. It’s coming soon, and we’ll share more when it’s ready.',
  }[item.id];
  return `<article class="expansion-band reveal" id="${item.id === 'verdantia' ? 'expansion-verdantia' : item.id}" data-accent="${item.accent}"><div class="expansion-band-art">${art(item.art, item.artAlt, { fallbackImage: item.fallbackArt, title: item.name, kicker: item.inspiration, accent: item.accent, sizes: '(max-width: 1000px) 100vw, 55vw' })}</div><div class="expansion-band-copy">${status(item.status, item.label)}<p class="expansion-kicker">${item.inspiration} · ${item.edition}</p><h3>${item.name}</h3><p>${copy}</p>${when ? `<p class="expansion-when">${when}</p>` : ''}<div class="actions">${actions}</div>${item.id !== 'verdantia' ? '<p class="fine-print">Downloadable content. Requires MegaBlast Mayhem on Steam.</p>' : ''}</div>${shots.length ? `<div class="expansion-band-shots">${shots.map(([name, alt, caption, kind]) => galleryItem(name, alt, caption, kind)).join('')}</div>` : ''}</article>`;
};

export default {
  file: 'megablast-mayhem.html', nav: 'game', title: 'Eucalyptus Edge: MegaBlast Mayhem',
  description: 'Cute fighters. Serious skills. Endless mayhem. Battle up to four local players or AI bots across handcrafted arenas in Eucalyptus Edge: MegaBlast Mayhem, available now on Steam.',
  preload: { href: 'assets/images/verdantia-remastered-capsule.webp', srcset: 'assets/images/verdantia-remastered-capsule-small.webp 640w, assets/images/verdantia-remastered-capsule.webp 1232w', sizes: '(max-width: 1000px) 100vw, 60vw' },
  schema: (site) => [{ '@type': 'VideoGame', name: site.fullTitle, url: `${site.url}/megablast-mayhem.html`, image: `${site.url}/assets/images/verdantia-remastered-capsule.webp`, description: 'A local multiplayer bomb-arena game for up to four players, with AI bots, three modes and handcrafted arenas across the regions of Verdantia.', genre: ['Action', 'Party', 'Arena'], gamePlatform: 'Windows PC', operatingSystem: 'Windows 10 or later', applicationCategory: 'Game', playMode: ['SinglePlayer', 'MultiPlayer'], numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 4 }, datePublished: site.release.iso, author: { '@id': `${site.url}/#studio` }, publisher: { '@id': `${site.url}/#studio` }, offers: { '@type': 'Offer', url: site.steam, availability: 'https://schema.org/InStock' }, trailer: { '@type': 'VideoObject', name: site.trailer.title, contentUrl: site.trailer.hls, thumbnailUrl: `${site.url}/assets/images/megablast-trailer-poster.webp`, description: 'Official gameplay trailer for Eucalyptus Edge: MegaBlast Mayhem, from its Steam store page.' } }],
  render: (site) => `
  <section class="game-hero" aria-labelledby="game-title">
    <div class="hero-backdrop" aria-hidden="true">${hasImage('library-hero') ? image('library-hero', '', { className: 'hero-backdrop-art', sizes: '100vw' }) : image('verdantia-remastered-capsule', '', { className: 'hero-backdrop-art is-ambient', sizes: '100vw' })}</div>
    <div class="container game-hero-inner">
      <div class="game-hero-art"><div class="framed-art">${image('verdantia-remastered-capsule', 'Eucalyptus Edge: MegaBlast Mayhem key art with the game’s fighters and logo', { priority: true, sizes: '(max-width: 1000px) 100vw, 60vw' })}</div></div>
      <div class="game-hero-copy">
        ${hasImage('megablast-logo') ? image('megablast-logo', '', { className: 'game-logo', sizes: '420px' }) : ''}<p class="eyebrow">Eucalyptus Edge</p>
        <h1 id="game-title" class="display"><span class="visually-hidden">Eucalyptus Edge: </span>MegaBlast Mayhem</h1>
        <p class="tagline">Cute fighters. Serious skills. Endless mayhem.</p>
        <p class="hero-status">${status('available', 'Available now on Steam')}<span>Windows PC · Released <time datetime="${site.release.iso}">${site.release.label}</time></span></p>
        <div class="actions">${steamButton(site.steam, 'Buy on Steam')}${site.demo ? button(site.demo, 'Play the free demo', { external: true, secondary: true }) : ''}${button('#trailer', 'Watch trailer', { play: true, ghost: true })}</div>
      </div>
    </div>
  </section>

  <section class="section pitch" aria-labelledby="pitch-title">
    <div class="container pitch-layout reveal">
      <h2 id="pitch-title" class="pitch-title">Four friends. One screen. <span>No mercy.</span></h2>
      <div><p class="lede">Drop a bomb, slip behind a wall and watch the arena light up. MegaBlast Mayhem is a couch battle game about split-second decisions, outrageous comebacks and that one friend who always kicks a bomb back.</p><p>Play with up to four people on one PC, or fill the empty seats with AI bots and take on the Region Tour solo. Online multiplayer isn’t part of the game.</p></div>
    </div>
    <div class="container stat-band reveal" role="list">
      <div role="listitem"><strong>1–4</strong><span>Local players</span></div>
      <div role="listitem"><strong>8</strong><span>Fighters</span></div>
      <div role="listitem"><strong>10</strong><span>Arenas</span></div>
      <div role="listitem"><strong>3</strong><span>Game modes</span></div>
      <div role="listitem"><strong>55</strong><span>Achievements</span></div>
    </div>
  </section>

  <section class="section section-tinted" id="gameplay" aria-labelledby="gameplay-title">
    <div class="container">
      ${sectionHeading('Gameplay', 'Easy to pick up. Hard to put down.', 'Everything in the base game, ready on day one.', 'gameplay-title')}
      <ul class="feature-grid">${features.map(([iconName, title, text]) => `<li class="reveal">${icon(iconName)}<h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>
      <p class="fine-print centered">Local multiplayer only. Online multiplayer is not included.</p>
    </div>
  </section>

  <section class="section trailer-section" id="trailer" aria-labelledby="trailer-title">
    <div class="container narrow">
      ${sectionHeading('Trailer', 'See it in motion.', '', 'trailer-title')}
      <div class="reveal">${trailer(site)}</div>
    </div>
  </section>

  ${screenshots.length ? `<section class="section" aria-labelledby="screens-title"><div class="container">${sectionHeading('Screenshots', 'From the arena floor.', 'Captured in game. Promotional art is labeled separately.', 'screens-title')}<div class="gallery-grid">${screenshots.map(([name, alt, caption]) => galleryItem(name, alt, caption)).join('')}</div></div></section>` : ''}

  <section class="section remastered" id="verdantia" aria-labelledby="verdantia-title" data-accent="verdantia">
    <div class="container">
      <div class="remastered-layout">
        <div class="reveal">
          <p class="eyebrow">Free update · Version ${site.version}</p>
          <h2 id="verdantia-title">Verdantia Remastered</h2>
          <p class="lede">The original adventure, refreshed for every player at no extra cost.</p>
          <ul class="check-list">
            <li><strong>Refreshed soundtrack.</strong> 24 updated music tracks.</li>
            <li><strong>Smoother performance.</strong> More efficient memory use and soundtrack streaming.</li>
            <li><strong>Improved interfaces.</strong> Clearer navigation and more responsive menus.</li>
            <li><strong>Touchscreen improvements.</strong> Menus that work well on touch screens.</li>
            <li><strong>Steam Deck work.</strong> Developer-tested on Steam Deck OLED.</li>
            <li><strong>Expansion ready.</strong> Works with the Padmara and Sylvaria expansions.</li>
          </ul>
          <p class="fine-print">Version ${site.version} is the current public version on Steam. <a href="news.html#patch-notes">Read the latest patch notes</a>.</p>
        </div>
        <figure class="region-feature reveal"><div class="framed-art">${image('verdantia-arena', 'The festival arena of Verdantia, lit by fireworks', { sizes: '(max-width: 1000px) 100vw, 50vw' })}</div></figure>
      </div>
      <p class="fine-print">Official Steam artwork.</p>
    </div>
  </section>

  ${seasonalSection({ headingId: 'winter-title-game', standard: false })}

  <section class="section expansions" id="expansions" aria-labelledby="expansions-title">
    <div class="container">
      ${sectionHeading('Expansions', 'Take the mayhem somewhere new.', 'Each expansion is its own region, inspired by a different part of the world.', 'expansions-title')}
      <div class="expansion-bands">${expansions.map((item) => expansionBand(item, site)).join('')}</div>
    </div>
  </section>

  <section class="section section-tinted" id="bundles" aria-labelledby="bundles-title">
    <div class="container">
      ${publicBundles.length > 1 ? sectionHeading('Bundles', 'Choose your collection.', 'See what each bundle includes. Only bundles marked “Available now” can be bought on Steam.', 'bundles-title') : sectionHeading('Bundle', 'The game and Padmara, together.', `The ${publicBundles[0].name} pairs MegaBlast Mayhem with the Padmara expansion in one purchase on Steam.`, 'bundles-title')}
      ${bundleSection()}
    </div>
  </section>

  <section class="section" id="steam-deck" aria-labelledby="steam-deck-heading">
    <div class="container">${deckSection()}</div>
  </section>

  <section class="section section-tinted" id="requirements" aria-labelledby="requirements-title">
    <div class="container">
      ${sectionHeading('System requirements', 'Ready for your PC.', 'Windows PC through Steam. Keyboard, Xbox and PlayStation controllers are supported.', 'requirements-title')}
      <div class="spec-grid reveal">
        <div class="spec"><h3>Minimum</h3><dl><div><dt>OS</dt><dd>Windows 10 64-bit</dd></div><div><dt>Processor</dt><dd>Intel Core i3-6100 or AMD FX-6300</dd></div><div><dt>Memory</dt><dd>4 GB RAM</dd></div><div><dt>Graphics</dt><dd>Intel HD 4000 or AMD Radeon R5</dd></div><div><dt>Storage</dt><dd>1 GB available space</dd></div></dl></div>
        <div class="spec"><h3>Recommended</h3><dl><div><dt>OS</dt><dd>Windows 11 64-bit</dd></div><div><dt>Processor</dt><dd>Intel Core i5 or AMD Ryzen 5</dd></div><div><dt>Memory</dt><dd>8 GB RAM</dd></div><div><dt>Graphics</dt><dd>Intel UHD 630 or AMD Radeon Vega 8</dd></div><div><dt>Storage</dt><dd>2 GB available space</dd></div></dl></div>
      </div>
      <p class="fine-print">Requirements match the Steam store page. Check Steam for the latest details before you buy.</p>
    </div>
  </section>

  <section class="final-cta" aria-labelledby="cta-title">
    <div class="hero-backdrop" aria-hidden="true">${image('padmara-world', '', { className: 'hero-backdrop-art', sizes: '100vw' })}</div>
    <div class="container final-cta-inner reveal">
      <p class="eyebrow">Available now</p>
      <h2 id="cta-title">Grab a controller. Start the mayhem.</h2>
      <div class="actions">${steamButton(site.steam, 'Buy on Steam')}${site.demo ? button(site.demo, 'Play the free demo', { external: true, secondary: true }) : ''}</div>
    </div>
  </section>`,
};
