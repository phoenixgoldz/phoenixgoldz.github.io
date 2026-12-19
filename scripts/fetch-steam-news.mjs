// Fetches MegaBlast Mayhem's official Steam announcements and patch notes (app 4999100) and saves them to
// src/data/steam-news.json, which the build turns into the site's news and patch notes.
//
//   node scripts/fetch-steam-news.mjs            fetch and save (the scheduled GitHub workflow runs this)
//   node scripts/fetch-steam-news.mjs --from F   use a saved Steam API response instead of the network
//
// The saved file is the cache: if Steam can't be reached, or answers with something unexpected, the file is
// left exactly as it is and the site keeps showing the last good news. The script then exits successfully
// with a warning, so a short Steam outage never breaks the site or its deployment.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const appId = 4999100;
const keep = 40;
const fetchCount = 20;
const target = fileURLToPath(new URL('../src/data/steam-news.json', import.meta.url));
// Only the studio's own posts (Steam's "Community Announcements"), never third-party press feeds.
const endpoint = `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${appId}&count=${fetchCount}&maxlength=0&feeds=steam_community_announcements&format=json`;
// The news API's post ids differ from the ids in Steam's public post addresses, so each post's address comes from
// the store's news feed (matched by title). A post the feed doesn't list links through Steam's own redirect.
const feed = `https://store.steampowered.com/feeds/news/app/${appId}/`;
const fallbackUrl = (gid) => `https://store.steampowered.com/news/externalpost/steam_community_announcements/${gid}`;

const warn = (message) => console.log(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `Warning: ${message}`);

async function get(url, as) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'phoenixgoldz.github.io news sync' }, signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`Steam answered HTTP ${response.status}`);
      return as === 'json' ? await response.json() : await response.text();
    } catch (error) {
      lastError = error;
      await new Promise((done) => setTimeout(done, attempt * 3000));
    }
  }
  throw lastError;
}

const decode = (text) => text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code))).replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16))).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const sameTitle = (text) => text.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();

// Title -> public address, from the store's RSS feed. Only addresses of this game's Steam news pages are accepted.
export function feedLinks(xml = '') {
  const links = new Map();
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = decode(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
    const link = decode(item.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '');
    if (title && new RegExp(`^https://store\\.steampowered\\.com/news/app/${appId}/view/\\d+$`).test(link)) links.set(sameTitle(title), link);
  }
  return links;
}

async function download() {
  const from = process.argv.indexOf('--from');
  if (from > 0) return { payload: JSON.parse(readFileSync(process.argv[from + 1], 'utf8')), links: new Map() };
  const payload = await get(endpoint, 'json');
  let links = new Map();
  try { links = feedLinks(await get(feed, 'text')); } catch (error) { warn(`Steam's news feed couldn't be read (${error.message}); new posts link through Steam's redirect.`); }
  return { payload, links };
}

export function normalizePosts(payload, links = new Map()) {
  const items = payload?.appnews?.newsitems;
  if (!Array.isArray(items)) throw new Error('Steam returned no news list');
  return items
    .filter((item) => item && String(item.appid ?? appId) === String(appId) && item.feedname === 'steam_community_announcements')
    .filter((item) => /^\d+$/.test(String(item.gid)) && typeof item.title === 'string' && Number.isFinite(item.date))
    .map((item) => ({
      gid: String(item.gid),
      title: item.title.trim(),
      date: new Date(item.date * 1000).toISOString(),
      url: links.get(sameTitle(item.title)) || fallbackUrl(item.gid),
      tags: Array.isArray(item.tags) ? item.tags.filter((tag) => typeof tag === 'string').sort() : [],
      contents: typeof item.contents === 'string' ? item.contents : '',
    }));
}

// Newly fetched posts replace everything from the same period (so edits and deletions on Steam carry over);
// older posts that Steam no longer returns are kept, up to `keep` in total.
export function merge(previous, fetched) {
  if (!fetched.length) return previous;
  const oldestFetched = Math.min(...fetched.map((post) => Date.parse(post.date)));
  const older = previous.filter((post) => Date.parse(post.date) < oldestFetched && !fetched.some((item) => item.gid === post.gid));
  // A post keeps the public address found earlier if the feed no longer lists it.
  const withLinks = fetched.map((post) => {
    const before = previous.find((item) => item.gid === post.gid);
    return post.url.includes('/externalpost/') && before?.url.includes('/view/') ? { ...post, url: before.url } : post;
  });
  return [...withLinks, ...older].sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || b.gid.localeCompare(a.gid)).slice(0, keep);
}

async function main() {
  const saved = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : { appId, posts: [] };
  let fetched;
  try {
    const { payload, links } = await download();
    fetched = normalizePosts(payload, links);
  } catch (error) {
    warn(`Steam news not updated, keeping the saved copy (${error.message}).`);
    return;
  }
  if (!fetched.length) {
    warn('Steam returned no announcements this time, so the saved copy was kept.');
    return;
  }
  const posts = merge(saved.posts || [], fetched);
  const next = `${JSON.stringify({ appId, source: 'Steam Community Announcements (ISteamNews GetNewsForApp)', posts }, null, 2)}\n`;
  if (existsSync(target) && readFileSync(target, 'utf8') === next) {
    console.log(`Steam news unchanged (${posts.length} posts, newest: ${posts[0].title}).`);
    return;
  }
  writeFileSync(target, next);
  const known = new Set((saved.posts || []).map((post) => post.gid));
  const added = posts.filter((post) => !known.has(post.gid));
  console.log(`Steam news saved: ${posts.length} posts, ${added.length} new${added.length ? ` (${added.map((post) => post.title).join('; ')})` : ''}.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
