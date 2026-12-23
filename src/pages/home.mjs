import { image, hasImage, icon, button, steamButton, sectionHeading, status } from '../components.mjs';
import { expansionGrid, latestNews, seasonalSection } from '../blocks.mjs';
import { publicBundles as bundles, echoes } from '../config.mjs';

const explosive = bundles.find((bundle) => bundle.status === 'available');
const backdrop = hasImage('library-hero')
  ? image('library-hero', '', { className: 'hero-backdrop-art', priority: true, sizes: '100vw' })
  : image('verdantia-remastered-capsule', '', { className: 'hero-backdrop-art is-ambient', sizes: '100vw' });

export default {
  file: 'index.html', nav: 'home', title: 'Extraordinary Worlds. Unforgettable Adventures.',
  description: 'PhoenixGold Game Studios is an independent studio creating bright, characterful worlds. Play Eucalyptus Edge: MegaBlast Mayhem and its expansions on Steam.',
  preload: { href: 'assets/images/verdantia-remastered-capsule.webp', srcset: 'assets/images/verdantia-remastered-capsule-small.webp 640w, assets/images/verdantia-remastered-capsule.webp 1232w', sizes: '(max-width: 1000px) 100vw, 56vw' },
  schema: (site) => [{ '@type': 'WebSite', name: site.name, url: `${site.url}/`, publisher: { '@id': `${site.url}/#studio` } }],
  render: (site) => `
  <section class="studio-hero" aria-labelledby="home-title">
    <div class="hero-backdrop" aria-hidden="true">${backdrop}</div>
    <div class="container studio-hero-inner">
      <div class="studio-hero-copy">
        <p class="eyebrow">PhoenixGold Game Studios</p>
        <h1 id="home-title" class="display">Extraordinary Worlds.<span>Unforgettable Adventures.</span></h1>
        <p class="lede">Discover the worlds, characters and adventures created by PhoenixGold Game Studios.</p>
        <div class="actions">${button('megablast-mayhem.html', 'Explore MegaBlast Mayhem')}${steamButton(site.steam, 'Buy on Steam', { secondary: true })}</div>
      </div>
      <figure class="studio-hero-feature">
        <div class="framed-art">${image('verdantia-remastered-capsule', 'Eucalyptus Edge: MegaBlast Mayhem key art with the game’s fighters and logo', { priority: true, sizes: '(max-width: 1000px) 100vw, 56vw' })}</div>
        <figcaption>${status('available', 'Available now on Steam')}<span>Eucalyptus Edge: MegaBlast Mayhem</span></figcaption>
      </figure>
    </div>
    <a class="scroll-cue" href="#featured"><span>Featured game</span>${icon('chevron')}</a>
  </section>

  ${seasonalSection()}

  <section class="section featured-game" id="featured" aria-labelledby="featured-title">
    <div class="container featured-layout">
      <div class="featured-media reveal">
        <a class="featured-shot" href="megablast-mayhem.html#gameplay">${image('padmara-gameplay', 'Four fighters battling in a Padmara arena in MegaBlast Mayhem', { sizes: '(max-width: 1000px) 100vw, 55vw' })}<span class="media-tag">Gameplay · Padmara expansion</span></a>
      </div>
      <div class="featured-copy reveal">
        <p class="eyebrow">Our current release</p>
        <h2 id="featured-title">MegaBlast Mayhem</h2>
        <p class="tagline">Cute fighters. Serious skills. Endless mayhem.</p>
        <p>Pass a controller to up to three friends, pick your fighters and blast your way through handcrafted arenas across Verdantia. Every round is quick to learn, hard to master and loud in the best way.</p>
        <ul class="pill-list"><li>${icon('users')}Up to 4 local players</li><li>${icon('robot')}Solo against AI bots</li><li>${icon('map')}Region Tour</li><li>${icon('controller')}Full controller support</li></ul>
        <div class="actions">${steamButton(site.steam, 'Buy on Steam')}${site.demo ? button(site.demo, 'Play the free demo', { external: true, secondary: true }) : ''}</div>
        <a class="text-link" href="megablast-mayhem.html">Discover the game ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section coming-soon" id="coming-soon" aria-labelledby="echoes-home-title" data-accent="verdantia">
    <div class="container featured-layout">
      <div class="featured-copy reveal">
        <p class="coming-soon-status">${status('coming', echoes.label)}</p>
        <p class="eyebrow">A new Eucalyptus Edge adventure</p>
        <h2 id="echoes-home-title">${echoes.name}</h2>
        <p class="tagline">${echoes.tagline}</p>
        <p>Taro and Banjo lead an isometric action roguelite for one player, or two players in online co-op. Descend into the ancient roots beneath Verdantia and fight to bring the Sanctuary back to life.</p>
        <ul class="pill-list"><li>${icon('robot')}Single-player</li><li>${icon('users')}Two-player online co-op</li><li>${icon('shuffle')}Action roguelite</li></ul>
        <div class="actions">${button(echoes.page, `Explore ${echoes.name}`)}${echoes.store ? steamButton(echoes.store, 'Wishlist on Steam', { secondary: true }) : ''}</div>
      </div>
      <div class="featured-media reveal">
        <a class="featured-shot" href="${echoes.page}">${image('echoes-key-art', 'Echoes of Verdantia key art: Banjo and Taro face Blighted creatures in a dark forest', { sizes: '(max-width: 1000px) 100vw, 55vw' })}<span class="media-tag">Key art · Coming soon</span></a>
      </div>
    </div>
  </section>

  <section class="section section-expansions" aria-labelledby="expansions-title">
    <div class="container">
      ${sectionHeading('Expansions', 'Four regions. Four distinct worlds.', 'Every expansion takes MegaBlast Mayhem somewhere new, with its own fighters, arenas and music.', 'expansions-title')}
      ${expansionGrid()}
      ${explosive ? `<aside class="bundle-callout reveal"><div>${status('available', 'Bundle · Available now')}<h3>${explosive.name}</h3><p>MegaBlast Mayhem and the Padmara expansion together in one purchase on Steam.</p></div><div class="actions">${steamButton(explosive.url, `Buy ${explosive.name} on Steam`, { secondary: true })}<a class="text-link" href="megablast-mayhem.html#bundles">See what’s included ${icon('arrow')}</a></div></aside>` : ''}
    </div>
  </section>

  <section class="section section-news" aria-labelledby="news-title">
    <div class="container">
      ${sectionHeading('Latest news', 'From the studio.', '', 'news-title')}
      ${latestNews(3)}
      <p class="section-more"><a class="text-link" href="news.html">All news ${icon('arrow')}</a></p>
    </div>
  </section>

  <section class="section studio-intro" aria-labelledby="studio-title">
    <div class="container studio-intro-layout">
      <div class="studio-intro-art reveal">${image('verdantia-arena', 'The festival arena of Verdantia, lit by fireworks', { sizes: '(max-width: 900px) 100vw, 50vw' })}<span class="media-tag">Official Steam artwork</span></div>
      <div class="reveal">
        <p class="eyebrow">The studio</p>
        <h2 id="studio-title">Independent. Imaginative. Built for play.</h2>
        <p>PhoenixGold Game Studios is an independent studio creating colorful worlds and characters for players who love to play together. MegaBlast Mayhem began as a university project in 2021 and grew into the studio’s first commercial game.</p>
        <p>It is the first chapter of Eucalyptus Edge, the studio’s larger flagship world.</p>
        <a class="text-link" href="studio.html">Our story ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section community" aria-labelledby="community-title">
    <div class="container community-panel reveal">
      <div><p class="eyebrow">Join the community</p><h2 id="community-title">Play, share and tell us what you think.</h2><p>Game news, patch notes and player discussions all live on Steam.</p></div>
      <div class="community-links">
        <a href="${site.community}" target="_blank" rel="noopener noreferrer">${icon('users')}<span><strong>Steam community</strong>Discussions and feedback</span>${icon('external')}</a>
        <a href="${site.news}" target="_blank" rel="noopener noreferrer">${icon('star')}<span><strong>Steam news</strong>Announcements and patch notes</span>${icon('external')}</a>
        ${site.demo ? `<a href="${site.demo}" target="_blank" rel="noopener noreferrer">${icon('controller')}<span><strong>Free demo</strong>Try it before you buy</span>${icon('external')}</a>` : ''}
      </div>
    </div>
  </section>`,
};
