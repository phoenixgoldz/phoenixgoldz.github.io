import { image, icon, button, steamButton, sectionHeading, status, galleryItem } from '../components.mjs';
import { echoes } from '../config.mjs';

// Eucalyptus Edge: Echoes of Verdantia, announced as coming soon.
// Everything here describes a game still in development. Keep it to what the studio has announced:
// no release date, no player count beyond two-player online co-op, no hardware claims.
// The Steam and wishlist buttons appear by themselves once echoes.store is set in config.mjs.
// Echoes of Verdantia is Taro and Banjo's story (studio direction, Dec 23 2026). They come first and
// share equal prominence everywhere on the site. Wren and Koda are supporting playable heroes.
const protagonists = [
  ['Taro', 'The Mystic Tanuki', 'A festival trickster carrying more than he meant to wake.'],
  ['Banjo', 'The Whip Dancer', 'A sugar glider whose whip never misses its cue.'],
];
const supporting = [
  ['Wren', 'The Lightfoot Brawler', 'A kangaroo who settles arguments with her gloves.'],
  ['Koda', 'The Joyful Dynamo', 'Big heart, heavy fists, and living roots at his call.'],
];
const features = [
  ['bolt', 'Fast, readable combat', 'Dash, strike and cancel your way through ever-changing root chambers.'],
  ['trophy', 'Towering guardians', 'Blight-corrupted guardians test everything you have learned on the way down.'],
  ['heart', 'Heroes who fight differently', 'Every hero has their own weapon, abilities and rhythm.'],
  ['users', 'Echo Bonds', 'Heroes who fight side by side unlock combined attacks, led by Taro and Banjo’s Rootweaver Waltz.'],
  ['plus', 'Pull each other up', 'Go down in battle and your partner can bring you back into the fight.'],
  ['map', 'Replayable expeditions', 'Hand-built and procedural chambers make every descent a little different.'],
  ['star', 'A Sanctuary that remembers', 'Bring home seeds, memories and materials, and watch the camp beneath the Great Eucalyptus grow.'],
  ['controller', 'Controller or keyboard', 'Built for a controller, with keyboard and mouse alongside.'],
];
// In-game captures from the development build, resized to 1600 × 900. Promotional art never goes here.
const screenshots = [
  ['echoes-shot-sanctuary-snow', 'Taro stands in the snowy Sanctuary at night while Banjo and Koda rest near a campfire, with a glowing purple portal up the stone steps', 'Snow in the Sanctuary'],
  ['echoes-shot-hollow-guardian', 'The Hollow Guardian raises a huge log above Banjo while Taro casts green magic beside the marked danger area', 'The Hollow Guardian attacks'],
  ['echoes-shot-healing-wave', 'Taro and Banjo in a green clearing as golden roots spread and push back the violet Blight', 'Healing the Rootbound Clearing'],
  ['echoes-shot-blighted-clearing', 'Taro and Banjo fight a Thornweaver and Frenzied Rootlings among violet crystals and Blighted ground', 'Fighting through the Blight'],
];

export default {
  file: echoes.page, nav: null, slug: 'echoes', title: `${echoes.fullTitle} · Coming Soon`,
  description: 'Eucalyptus Edge: Echoes of Verdantia is an isometric action roguelite for one player, or two players in online co-op, from PhoenixGold Game Studios. Coming soon to Steam for Windows PC.',
  ogImage: 'og-echoes-of-verdantia.jpg', ogAlt: 'Echoes of Verdantia key art: Banjo and Taro face the Blight in a dark forest',
  preload: { href: 'assets/images/echoes-key-art.webp', srcset: 'assets/images/echoes-key-art-small.webp 640w, assets/images/echoes-key-art.webp 1232w', sizes: '(max-width: 1000px) 100vw, 60vw' },
  schema: (site) => [{ '@type': 'VideoGame', name: echoes.fullTitle, url: `${site.url}/${echoes.page}`, image: `${site.url}/assets/images/echoes-key-art.webp`, description: 'An isometric action roguelite for one player, or two players in online co-op, set in the Eucalyptus Edge universe.', genre: ['Action', 'Roguelite', 'RPG'], gamePlatform: 'Windows PC', applicationCategory: 'Game', playMode: ['SinglePlayer', 'CoOp'], author: { '@id': `${site.url}/#studio` }, publisher: { '@id': `${site.url}/#studio` } }],
  render: () => `
  <section class="game-hero" aria-labelledby="echoes-title" data-accent="verdantia">
    <div class="hero-backdrop" aria-hidden="true">${image('echoes-hero', '', { className: 'hero-backdrop-art', sizes: '100vw' })}</div>
    <div class="container game-hero-inner">
      <div class="game-hero-art"><div class="framed-art">${image('echoes-key-art', 'Echoes of Verdantia key art: Banjo, a sugar glider with a glowing whip, and Taro, a tanuki in a straw hat with a staff of green magic, face Blighted creatures in a dark forest', { priority: true, sizes: '(max-width: 1000px) 100vw, 60vw' })}</div></div>
      <div class="game-hero-copy">
        <p class="eyebrow">Eucalyptus Edge</p>
        <h1 id="echoes-title" class="display"><span class="visually-hidden">Eucalyptus Edge: </span>Echoes of <span>Verdantia</span></h1>
        <p class="tagline">${echoes.tagline}</p>
        <p class="hero-status">${status('coming', echoes.label)}<span>Windows PC · Release date to be announced</span></p>
        <div class="actions">${echoes.store ? steamButton(echoes.store, 'Wishlist on Steam') : ''}${button('#trailer', 'Watch the concept trailer', { secondary: Boolean(echoes.store) })}${button('#about', 'Discover the game', { secondary: true })}${button('#screenshots', 'See screenshots', { secondary: true })}</div>
        ${echoes.store ? '' : '<p class="fine-print">The Steam store page isn’t open yet. This page will link to it when it is.</p>'}
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="trailer" aria-labelledby="trailer-title" data-accent="verdantia">
    <div class="container">
      ${sectionHeading('Concept trailer', 'Coming soon <span>to Steam.</span>', 'A first look at Taro and Banjo’s adventure.', 'trailer-title')}
      <figure class="trailer-frame reveal">
        <video controls playsinline preload="none" width="1280" height="720" poster="assets/images/echoes-concept-trailer-poster.jpg" aria-label="Echoes of Verdantia concept trailer, one minute, with sound">
          <source src="assets/video/echoes-concept-trailer.mp4" type="video/mp4">
          <a href="assets/video/echoes-concept-trailer.mp4">Download the Echoes of Verdantia concept trailer (MP4)</a>
        </video>
        <figcaption class="fine-print">Concept trailer from a development build, so details may change.</figcaption>
      </figure>
    </div>
  </section>

  <section class="section pitch" id="about" aria-labelledby="about-title" data-accent="verdantia">
    <div class="container pitch-layout reveal">
      <h2 id="about-title" class="pitch-title">The Great Eucalyptus <span>is dying.</span></h2>
      <div>
        <p class="lede">On the night of the Festival of a Thousand Lanterns, something ancient stirs beneath Akatsura. Roots that once bound the kingdoms of Verdantia together begin to pull them into one another.</p>
        <p>Snow falls where it never has. Ruins rise in the wrong places. Spirits wander far from home.</p>
        <p><strong>Eucalyptus Edge: Echoes of Verdantia</strong> is an isometric action roguelite for one player, or two players in online co-op. Taro and Banjo lead the way. Choose your hero, descend into the root network and fight to bring the Sanctuary back to life.</p>
        <ul class="pill-list"><li>${icon('robot')}Single-player</li><li>${icon('users')}Two-player online co-op</li><li>${icon('shuffle')}Action roguelite</li><li>${icon('controller')}Controller, keyboard and mouse</li></ul>
      </div>
    </div>
  </section>

  <section class="section section-tinted" aria-labelledby="heroes-title" data-accent="verdantia">
    <div class="container">
      ${sectionHeading('Taro and Banjo’s adventure', 'Two heroes. <span>One bond.</span>', 'This is Taro and Banjo’s story, and the Rootweaver Waltz is their signature Echo Bond.', 'heroes-title')}
      <ul class="hero-roster hero-roster-leads">${protagonists.map(([name, title, line]) => `<li class="reveal"><p class="roster-role">Main protagonist</p><h3>${name}</h3><p class="roster-title">${title}</p><p>${line}</p></li>`).join('')}</ul>
      <h3 class="roster-subhead">Fighting alongside them</h3>
      <ul class="hero-roster hero-roster-support">${supporting.map(([name, title, line]) => `<li class="reveal"><h3>${name}</h3><p class="roster-title">${title}</p><p>${line}</p></li>`).join('')}</ul>
      <p class="fine-print roster-note">More heroes from across the Eucalyptus Edge universe join the journey.</p>
    </div>
  </section>

  <section class="section" aria-labelledby="features-title" data-accent="verdantia">
    <div class="container">
      ${sectionHeading('Stronger together', 'Purify the Blight. <span>Bring the Sanctuary home.</span>', 'Play the whole adventure solo, or invite a friend into your Sanctuary and set out as a pair.', 'features-title')}
      <ul class="feature-grid feature-grid-4">${features.map(([iconName, title, text]) => `<li class="reveal">${icon(iconName)}<h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section section-tinted" id="screenshots" aria-labelledby="screenshots-title">
    <div class="container">${sectionHeading('Screenshots', 'A first look.', 'Captured in a development build, so details may change. Select an image to see it larger.', 'screenshots-title')}<div class="gallery-grid">${screenshots.map(([name, alt, caption]) => galleryItem(name, alt, caption, 'Work in progress')).join('')}</div></div>
  </section>

  <section class="section" aria-labelledby="facts-title">
    <div class="container fact-panel reveal">
      <p class="eyebrow">At a glance</p>
      <h2 id="facts-title">The facts so far.</h2>
      <dl class="fact-list"><div><dt>Full title</dt><dd>${echoes.fullTitle}</dd></div><div><dt>Developer / Publisher</dt><dd>PhoenixGold Game Studios</dd></div><div><dt>Genre</dt><dd>Action roguelite RPG</dd></div><div><dt>Players</dt><dd>Single-player, or two players in online co-op</dd></div><div><dt>Platforms</dt><dd>Windows PC via Steam. Steam Deck is planned.</dd></div><div><dt>Status</dt><dd>In development</dd></div><div><dt>Release date</dt><dd>To be announced</dd></div></dl>
      <p class="fine-print">Echoes of Verdantia is in development. Features described on this page can change before release.</p>
    </div>
  </section>

  <section class="section" aria-labelledby="soon-title">
    <div class="container purchase-panel reveal" data-accent="verdantia">
      <div>${status('coming', echoes.label)}<h2 id="soon-title">The roots are stirring.</h2><p>${echoes.store ? 'Add Echoes of Verdantia to your Steam wishlist to hear when it launches.' : 'The Steam store page for Echoes of Verdantia isn’t open yet. Studio news is the place to hear when it is.'}</p><div class="actions">${echoes.store ? steamButton(echoes.store, 'Wishlist on Steam') : ''}${button('news.html', 'Studio news', { secondary: Boolean(echoes.store) })}</div></div>
      <aside>${image('echoes-logo', 'Eucalyptus Edge: Echoes of Verdantia logo', { className: 'echoes-logo', sizes: '320px' })}<h3>New to Eucalyptus Edge?</h3><p>The world of Verdantia began with MegaBlast Mayhem, available now on Steam.</p><a class="text-link" href="megablast-mayhem.html">Explore MegaBlast Mayhem ${icon('arrow')}</a></aside>
    </div>
  </section>`,
};
