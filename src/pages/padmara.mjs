import { image, button, steamButton, icon, sectionHeading, galleryItem, status } from '../components.mjs';
import { expansion } from '../config.mjs';

const padmara = expansion('padmara');

export default {
  file: 'padmara.html', nav: null, slug: 'padmara', title: 'Padmara Expansion · Available Now',
  description: 'Padmara, the first expansion for Eucalyptus Edge: MegaBlast Mayhem, is available now on Steam. A new India-inspired region with four fighters, five arenas and a new Region Tour.',
  ogImage: 'og-padmara.jpg', ogAlt: 'Padmara expansion key art',
  preload: { href: 'assets/images/padmara-world.webp', srcset: 'assets/images/padmara-world-small.webp 640w, assets/images/padmara-world.webp 1920w', sizes: '100vw' },
  schema: (site) => [{ '@type': 'VideoGame', name: 'Eucalyptus Edge: MegaBlast Mayhem — Padmara Expansion', url: `${site.url}/padmara.html`, image: `${site.url}/assets/images/padmara-key-art.webp`, gamePlatform: 'Windows PC', applicationCategory: 'Game', datePublished: padmara.released.iso, publisher: { '@id': `${site.url}/#studio` }, isPartOf: { '@type': 'VideoGame', name: site.fullTitle, url: `${site.url}/megablast-mayhem.html` }, offers: { '@type': 'Offer', url: padmara.store, availability: 'https://schema.org/InStock' } }],
  render: (site) => `
  <section class="region-hero" data-accent="padmara" aria-labelledby="padmara-title">
    <div class="region-hero-art">${image('padmara-world', 'The lantern-lit palaces and lotus gardens of Padmara', { priority: true, sizes: '100vw' })}</div>
    <div class="container region-hero-content">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="megablast-mayhem.html">MegaBlast Mayhem</a><span aria-hidden="true">/</span><a href="megablast-mayhem.html#expansions">Expansions</a></nav>
      ${status('available', 'Available now')}
      <p class="eyebrow">India-inspired expansion</p>
      <h1 id="padmara-title" class="display">Welcome to <span>Padmara.</span></h1>
      <p class="lede">New horizons. Familiar rivalries. A kingdom of lotus gardens, royal courtyards and festival streets is waiting beyond Verdantia.</p>
      <div class="actions">${steamButton(padmara.store, 'Buy Padmara on Steam')}${button('#included', 'What’s included', { secondary: true })}</div>
      <p class="fine-print">Downloadable content. Requires MegaBlast Mayhem on Steam. Released <time datetime="${padmara.released.iso}">${padmara.released.label}</time>.</p>
    </div>
  </section>

  <div class="container stat-band" role="list"><div role="listitem"><strong>1</strong><span>New region</span></div><div role="listitem"><strong>4</strong><span>New fighters</span></div><div role="listitem"><strong>5</strong><span>New arenas</span></div><div role="listitem"><strong>1</strong><span>New Region Tour</span></div><div role="listitem"><strong>5</strong><span>New achievements</span></div></div>

  <section class="section" id="included" aria-labelledby="included-title" data-accent="padmara">
    <div class="container region-intro">
      <div class="reveal"><p class="eyebrow">The first expansion</p><h2 id="included-title">A new chapter, with room for more chaos.</h2><p class="lede">Inspired by India’s architecture, gardens, waterways and celebrations, Padmara brings a whole new atmosphere to MegaBlast Mayhem.</p><p>Travel through a new Region Tour, meet the Royal Messenger and test your tactics across five handcrafted arenas, each with its own music.</p></div>
      <figure class="poster-frame reveal">${image('padmara-poster', 'Official Padmara Expansion and Visual Upgrade artwork', { sizes: '(max-width: 760px) 80vw, 380px' })}<figcaption>Promotional artwork</figcaption></figure>
    </div>
    <div class="container"><ul class="feature-grid feature-grid-4">
      <li class="reveal">${icon('grid')}<h3>Five new arenas</h3><p>Lotus ponds, temple architecture, royal courtyards, waterways and festival scenery.</p></li>
      <li class="reveal">${icon('users')}<h3>Four new fighters</h3><p>Arjun, Kiran, Meera and Rohan join the roster.</p></li>
      <li class="reveal">${icon('map')}<h3>A new Region Tour</h3><p>Earn medals and reach a new chapter finale with its own regional soundtrack.</p></li>
      <li class="reveal">${icon('trophy')}<h3>Built for game night</h3><p>Local multiplayer, controller support, five new achievements and Steam Cloud.</p></li>
    </ul></div>
  </section>

  <section class="section section-tinted" id="gallery" aria-labelledby="gallery-title">
    <div class="container">${sectionHeading('Screenshots', 'Step into Padmara.', 'Captured in game. Select an image to see it larger.', 'gallery-title')}<div class="gallery-grid">${galleryItem('padmara-gameplay', 'Four fighters battle in a palace-themed Padmara arena', 'Padmara · Royal arena')}${galleryItem('lotus-gardens', 'An arena in Padmara surrounded by lantern-lit festival scenery', 'Padmara · Lotus Gardens')}</div></div>
  </section>

  <section class="section" aria-labelledby="buy-title">
    <div class="container purchase-panel reveal" data-accent="padmara">
      <div>${status('available', 'Available now')}<h2 id="buy-title">Your next adventure starts in Padmara.</h2><p>Add the expansion to your MegaBlast Mayhem library on Steam, or get both together in the MegaBlast Mayhem: Explosive Visual Bundle.</p><div class="actions">${steamButton(padmara.store, 'Buy Padmara on Steam')}${button('megablast-mayhem.html#bundles', 'See what’s in the bundle', { secondary: true })}</div></div>
      <aside><p class="eyebrow">Before you arrive</p><h3>You’ll need the base game.</h3><p>Padmara is downloadable content for Eucalyptus Edge: MegaBlast Mayhem, available now on Steam for Windows PC.</p><a class="text-link" href="megablast-mayhem.html">Explore MegaBlast Mayhem ${icon('arrow')}</a></aside>
    </div>
  </section>`,
};
