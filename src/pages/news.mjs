import { image, button, sectionHeading } from '../components.mjs';
import { newsCard } from '../blocks.mjs';
import { allNews, latestPatch, patchPosts } from '../steam-news.mjs';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The newest patch notes, shown in full on the site and updated automatically from Steam.
const patchNotes = (site) => {
  if (!latestPatch) return '';
  const earlier = patchPosts.slice(1, 6);
  const steamLink = `<a class="text-link" href="${latestPatch.url}" target="_blank" rel="noopener noreferrer">${latestPatch.html ? 'Read this post on Steam' : 'Read the full patch notes on Steam'}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
  return `
  <section class="section" id="patch-notes" aria-labelledby="patch-notes-title"><div class="container patch-notes-layout">
    <article class="patch-notes reveal" data-steam-gid="${latestPatch.gid}">
      <p class="eyebrow">Latest patch notes · <time datetime="${latestPatch.date}">${latestPatch.dateLabel}</time></p>
      <h2 id="patch-notes-title">${escape(latestPatch.title)}</h2>
      ${latestPatch.html ? `<div class="patch-notes-body">${latestPatch.html}</div>` : `<p class="lede">The full notes for this update are on Steam.</p>`}
      ${latestPatch.omitted ? '<p class="fine-print">A few lines of this post are only shown on Steam.</p>' : ''}
      <p class="patch-notes-source">${steamLink}</p>
    </article>
    ${earlier.length ? `<aside class="patch-notes-earlier reveal" aria-labelledby="earlier-patches-title"><h3 id="earlier-patches-title">Earlier patch notes</h3><ul>${earlier.map((post) => `<li><a href="${post.url}" target="_blank" rel="noopener noreferrer"><span>${escape(post.title)}</span><time datetime="${post.date}">${post.dateLabel}</time><span class="visually-hidden"> (opens in a new tab)</span></a></li>`).join('')}</ul>${button(site.news, 'All news on Steam', { external: true, secondary: true })}</aside>` : ''}
  </div></section>`;
};

export default {
  file: 'news.html', nav: null, slug: 'news', title: 'News & Patch Notes',
  description: 'The latest news from PhoenixGold Game Studios: MegaBlast Mayhem patch notes, updates, expansion releases and upcoming events, updated from Steam.',
  render: (site) => {
    const upcoming = allNews.filter((item) => item.status === 'scheduled');
    const published = allNews.filter((item) => item.status === 'published');
    return `
  <section class="page-hero page-hero-compact" aria-labelledby="news-page-title">
    <div class="hero-backdrop" aria-hidden="true">${image('library-hero', '', { className: 'hero-backdrop-art', priority: true, sizes: '100vw' })}</div>
    <div class="container page-hero-inner"><p class="eyebrow">News &amp; patch notes</p><h1 id="news-page-title" class="display">Studio news.</h1><p class="lede">Releases, updates and upcoming events. New Steam announcements and patch notes appear here automatically.</p></div>
  </section>
  ${upcoming.length ? `<section class="section" aria-labelledby="upcoming-title"><div class="container">${sectionHeading('Coming up', 'On the calendar.', '', 'upcoming-title')}<div class="news-grid news-grid-2" data-news-upcoming>${upcoming.map((item) => newsCard(item)).join('')}</div></div></section>` : ''}
  ${patchNotes(site)}
  <section class="section section-tinted" aria-labelledby="recent-title"><div class="container">${sectionHeading('Recent news', 'What’s new.', '', 'recent-title')}<div class="news-grid" data-news-archive>${published.map((item) => newsCard(item)).join('')}</div>
  <p class="section-more">${button(site.news, 'All announcements on Steam', { external: true, secondary: true })}</p></div></section>`;
  },
};
