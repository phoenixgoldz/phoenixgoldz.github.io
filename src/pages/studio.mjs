import { image, button, icon, sectionHeading, status } from '../components.mjs';
import { expansion } from '../config.mjs';

const padmara = expansion('padmara');
const sylvaria = expansion('sylvaria');

export default {
  file: 'studio.html', nav: null, slug: 'studio', title: 'About the Studio',
  description: 'PhoenixGold Game Studios is the independent studio behind Eucalyptus Edge: MegaBlast Mayhem. Read how a 2021 university project became the studio’s first commercial game.',
  render: (site) => `
  <section class="page-hero" aria-labelledby="studio-title">
    <div class="hero-backdrop" aria-hidden="true">${image('verdantia-arena', '', { className: 'hero-backdrop-art', priority: true, sizes: '100vw' })}</div>
    <div class="container page-hero-inner"><p class="eyebrow">About the studio</p><h1 id="studio-title" class="display">Independent studio. <span>Imaginative worlds.</span></h1><p class="lede">PhoenixGold Game Studios creates bright, characterful games that bring people together around one screen.</p></div>
  </section>

  <section class="section" aria-labelledby="story-title">
    <div class="container story-layout">
      <div class="reveal"><p class="eyebrow">Our story</p><h2 id="story-title">From a classroom idea to Steam.</h2></div>
      <div class="story-copy reveal">
        <p class="lede">MegaBlast Mayhem began in 2021 as a university project.</p>
        <p>The concept came from Trevor Hicks, who co-developed the original version with classmate Calvin Bryant in an introductory JavaScript and object-oriented programming course.</p>
        <p>The idea stayed with the studio. It was rebuilt and expanded into PhoenixGold Game Studios’ first commercial release, Eucalyptus Edge: MegaBlast Mayhem, which launched on Steam in <time datetime="${site.release.iso}">${site.release.label}</time>. The commercial game and its expansions are developed by PhoenixGold Game Studios.</p>
        <p>MegaBlast Mayhem is the studio’s current focus. It is set in the world of Eucalyptus Edge, the studio’s larger flagship project.</p>
      </div>
    </div>
  </section>

  <section class="section section-tinted" aria-labelledby="values-title">
    <div class="container">${sectionHeading('What drives us', 'The play comes first.', '', 'values-title')}<div class="principles">
      <article class="reveal"><span>01</span><h3>Easy to join, fun to master</h3><p>Clear rules and readable action give every player room to find their own tactics.</p></article>
      <article class="reveal"><span>02</span><h3>Worlds with personality</h3><p>Memorable fighters and distinct regions give every rematch a sense of place.</p></article>
      <article class="reveal"><span>03</span><h3>Better when shared</h3><p>The best victories are the ones you celebrate with someone sitting beside you.</p></article>
    </div></div>
  </section>

  <section class="section" aria-labelledby="timeline-title">
    <div class="container narrow">${sectionHeading('The journey so far', 'Milestones.', '', 'timeline-title')}
      <ol class="timeline">
        <li class="reveal"><time datetime="2021">2021</time><div><h3>A university project</h3><p>The first version of MegaBlast Mayhem is built in an introductory JavaScript and object-oriented programming course.</p></div></li>
        <li class="reveal"><time datetime="${site.release.iso}">${site.release.label}</time><div>${status('available', 'Released')}<h3>MegaBlast Mayhem launches on Steam</h3><p>The studio’s first commercial release arrives for Windows PC.</p><a class="text-link" href="megablast-mayhem.html">Explore the game ${icon('arrow')}</a></div></li>
        <li class="reveal"><time datetime="${padmara.released.iso}">${padmara.released.label}</time><div>${status('available', 'Released')}<h3>Padmara expansion</h3><p>A new India-inspired region with four fighters and five arenas.</p><a class="text-link" href="padmara.html">Discover Padmara ${icon('arrow')}</a></div></li>
        <li class="reveal"><time datetime="2026-12-09">December 2026</time><div>${status('available', 'Released')}<h3>Verdantia Remastered</h3><p>A free update with a refreshed soundtrack, smoother performance and Steam Deck work. Version ${site.version} followed on December 10.</p></div></li>
        <li class="reveal"><time datetime="${sylvaria.target.iso}">${sylvaria.target.label}</time><div>${status('coming', 'Coming soon')}<h3>Sylvaria expansion</h3><p>A Celtic-inspired region of ancient forests and glowing Waystones, targeting ${sylvaria.target.label}.</p><a class="text-link" href="megablast-mayhem.html#sylvaria">Learn more ${icon('arrow')}</a></div></li>
      </ol>
    </div>
  </section>

  <section class="section" aria-labelledby="contact-title">
    <div class="container community-panel reveal"><div><p class="eyebrow">Keep in touch</p><h2 id="contact-title">Follow the next chapter.</h2><p>Official news and player conversations happen on Steam. Press and partners can find facts and artwork in the press kit.</p></div><div class="actions">${button(site.news, 'Studio news on Steam', { external: true })}${button('press.html', 'Press &amp; media', { secondary: true })}</div></div>
  </section>`,
};
