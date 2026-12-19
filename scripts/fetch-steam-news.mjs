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

const warn = (message) => console.log(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `Warning: ${message}`);

async function download() {
  const from = process.argv.indexOf('--from');
  if (from > 0) return JSON.parse(readFileSync(process.argv[from + 1], 'utf8'));
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(endpoint, { headers: { 'User-Agent': 'phoenixgoldz.github.io news sync' }, signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`Steam answered HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      await new Promise((done) => setTimeout(done, attempt * 3000));
    }
  }
  throw lastError;
}

export function normalizePosts(payload) {
  const items = payload?.appnews?.newsitems;
  if (!Array.isArray(items)) throw new Error('Steam returned no news list');
  return items
    .filter((item) => item && String(item.appid ?? appId) === String(appId) && item.feedname === 'steam_community_announcements')
    .filter((item) => /^\d+$/.test(String(item.gid)) && typeof item.title === 'string' && Number.isFinite(item.date))
    .map((item) => ({
      gid: String(item.gid),
      title: item.title.trim(),
      date: new Date(item.date * 1000).toISOString(),
      url: `https://store.steampowered.com/news/app/${appId}/view/${item.gid}`,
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
  return [...fetched, ...older].sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || b.gid.localeCompare(a.gid)).slice(0, keep);
}

async function main() {
  const saved = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : { appId, posts: [] };
  let fetched;
  try {
    fetched = normalizePosts(await download());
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
