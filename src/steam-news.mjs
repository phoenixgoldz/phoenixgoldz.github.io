// Joins the studio's hand-written news (news.mjs) with MegaBlast Mayhem's Steam announcements and patch notes
// (src/data/steam-news.json, refreshed by .github/workflows/steam-news.yml). Every Steam post passes the site's
// content rules first: a post that names something private is held back entirely, and any line that breaks
// another rule is left out (the full post is always one click away on Steam).
import steam from './data/steam-news.json' with { type: 'json' };
import { news as curated } from './news.mjs';
import { bbcodeToHtml, excerpt } from './bbcode.mjs';
import { textProblems, mentionsPrivateName } from './content-rules.mjs';
import { versionIn } from './steam-version.mjs';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unescape = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const linkHosts = new Set(['store.steampowered.com', 'steamcommunity.com', 'help.steampowered.com', 'phoenixgoldz.github.io']);

const allowLink = (href) => {
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && linkHosts.has(url.hostname) && !textProblems(href).length;
  } catch { return false; }
};
// A block of a post may show only if its words and its links pass every content rule.
const blockProblems = (html) => textProblems(`${unescape(html)} ${[...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]).join(' ')}`);

// Steam shows each visitor their own time; the site dates posts in Pacific time, like its event times.
const dateLabel = (iso) => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(iso));
const pacificDay = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date(iso));

// Existing approved artwork for a card, chosen from the post's title. No new artwork is ever made or downloaded.
const artFor = (title) => {
  const rules = [
    [/winter|festival|holiday|christmas|santa|snow|🎄|❄/i, 'winter-celebration-2026'],
    [/sylvaria/i, 'sylvaria-capsule'],
    [/padmara/i, 'padmara-key-art'],
    [/steam deck/i, 'steam-deck-cover'],
    [/explosion|visual/i, 'verdantia-arena'],
  ];
  return rules.find(([pattern]) => pattern.test(title))?.[1] || 'library-hero';
};

export const isPatch = (post) => Boolean(versionIn(post.title)) || post.tags?.includes('patchnotes');

// Every post, with what the site may show of it. held: the reason a post can't appear at all.
export const steamPosts = (steam.posts || []).map((post) => {
  const titleProblems = textProblems(`${post.title} ${post.url}`);
  const held = mentionsPrivateName(`${post.title}\n${post.contents}`) ? 'names something the studio keeps private'
    : titleProblems.length ? `title or link: ${titleProblems.join(', ')}` : null;
  let omitted = 0;
  let kept = 0;
  const body = held ? '' : bbcodeToHtml(post.contents, {
    allowLink,
    keep: (html) => {
      if (blockProblems(html).length) { omitted++; return ''; }
      kept++;
      return html;
    },
  });
  const text = body ? unescape(body.replace(/<\/(?:p|h3|h4|li|pre)>|<br>|<hr>/g, '\n')) : '';
  // A card's summary comes from the post's paragraphs (not its banner headings) when it has any,
  // skipping an opening line that only repeats the title.
  const paragraphs = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((match) => unescape(match[1].replace(/<br>/g, ' ')).trim());
  const lines = paragraphs.length ? paragraphs : text.split('\n');
  const lead = lines.filter((line) => line.trim() && line.trim() !== post.title.trim()).join(' ');
  let summary = lead ? excerpt(lead) : '';
  if (summary && textProblems(summary).length) summary = '';
  // If most of a post had to be left out, the site sends readers to Steam instead of showing a patchy version.
  const showBody = Boolean(body) && kept > 0 && omitted <= kept;
  return {
    ...post, held, patch: isPatch(post), version: versionIn(post.title),
    html: showBody ? body : '', omitted: showBody ? omitted : 0, summary,
    dateLabel: dateLabel(post.date), day: pacificDay(post.date),
  };
});
export const shownPosts = steamPosts.filter((post) => !post.held);
export const heldPosts = steamPosts.filter((post) => post.held);

// News card data for a Steam post, in the same shape as the hand-written items.
const card = (post) => ({
  id: `steam-${post.gid}`, date: post.date, dateLabel: post.dateLabel, status: 'published',
  category: post.patch ? 'Patch notes' : 'Announcement', title: escape(post.title), art: artFor(post.title),
  summary: escape(post.summary || 'Read the full post on Steam.'), link: post.url, linkLabel: post.patch ? 'Read the patch notes' : 'Read on Steam',
});

// Hand-written items stay as written. A Steam post they already cover (steamPost) isn't shown twice.
const covered = new Set(curated.map((item) => item.steamPost).filter(Boolean));
const isCovered = (post) => covered.has(post.url.match(/\/view\/(\d+)$/)?.[1]);
const time = (item) => Date.parse(item.date.length === 7 ? `${item.date}-01` : item.date);
const scheduled = curated.filter((item) => item.status === 'scheduled');
const published = [...curated.filter((item) => item.status !== 'scheduled'), ...shownPosts.filter((post) => !isCovered(post)).map(card)]
  .sort((a, b) => time(b) - time(a));
export const allNews = [...scheduled, ...published];

// The newest patch notes that can be shown, and the ones before it.
export const patchPosts = shownPosts.filter((post) => post.patch);
export const latestPatch = patchPosts[0] || null;
