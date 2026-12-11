import { image, icon, button, sectionHeading } from '../components.mjs';
import { newsCard } from '../blocks.mjs';
import { news } from '../news.mjs';

export default {
  file: 'news.html', nav: null, slug: 'news', title: 'News & Announcements',
  description: 'The latest news from PhoenixGold Game Studios: MegaBlast Mayhem updates, expansion releases, Steam Deck testing and upcoming events.',
  render: (site) => {
    const upcoming = news.filter((item) => item.status === 'scheduled');
    const published = news.filter((item) => item.status === 'published');
    return `
  <section class="page-hero page-hero-compact" aria-labelledby="news-page-title">
    <div class="hero-backdrop" aria-hidden="true">${image('library-hero', '', { className: 'hero-backdrop-art', priority: true, sizes: '100vw' })}</div>
    <div class="container page-hero-inner"><p class="eyebrow">News &amp; announcements</p><h1 id="news-page-title" class="display">Studio news.</h1><p class="lede">Releases, updates and upcoming events. Full patch notes are always on Steam.</p></div>
  </section>
  ${upcoming.length ? `<section class="section" aria-labelledby="upcoming-title"><div class="container">${sectionHeading('Coming up', 'On the calendar.', '', 'upcoming-title')}<div class="news-grid news-grid-2" data-news-upcoming>${upcoming.map((item) => newsCard(item)).join('')}</div></div></section>` : ''}
  <section class="section section-tinted" aria-labelledby="recent-title"><div class="container">${sectionHeading('Recent news', 'What’s new.', '', 'recent-title')}<div class="news-grid" data-news-archive>${published.map((item) => newsCard(item)).join('')}</div>
  <p class="section-more">${button(site.news, 'All announcements on Steam', { external: true, secondary: true })}</p></div></section>`;
  },
};
