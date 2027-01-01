import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundles, publicBundles, site, echoes, studioVersion } from '../src/config.mjs';
import steamData from '../src/data/steam-news.json' with { type: 'json' };
import { currentVersion, newerVersion } from '../src/steam-version.mjs';
import { steamPosts, latestPatch, allNews } from '../src/steam-news.mjs';
import { bbcodeToHtml } from '../src/bbcode.mjs';
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(join(folder, entry.name)) : [join(folder, entry.name)]);
assert(existsSync(root), 'Run npm run build first');
const files = walk(root);
const repository = resolve(root, '..');
assert(existsSync(join(repository, 'index.html')), 'Repository-root homepage missing: branch-based GitHub Pages would show the README');
assert(existsSync(join(repository, '.nojekyll')), 'Repository-root .nojekyll missing');
for (const file of files) {
  const published = join(repository, file.slice(root.length));
  assert(existsSync(published), `Missing repository-root publication file: ${published}`);
  assert.deepEqual(readFileSync(published), readFileSync(file), `Repository-root publication differs from dist: ${published}`);
}
const pages = files.filter((file) => file.endsWith('.html'));
const contents = new Map(pages.map((file) => [file, readFileSync(file, 'utf8')]));
// Product claims the site must never make (see the overhaul brief). Shared with the Steam news filter.
import { forbidden, mentionsPrivateName, textProblems } from '../src/content-rules.mjs';
let commonHeader;
let commonFooter;
let checkedLinks = 0;
function verifyLocal(source, raw, base = '') {
  const url = raw.replaceAll('&amp;', '&');
  if (/^(?:https?:|mailto:|data:|tel:)/.test(url)) return;
  const [pathname, fragment] = url.split('#');
  if (!pathname && !fragment) return;
  const baseDirectory = base === '/' ? root : resolve(dirname(source), base || '.');
  const file = pathname ? resolve(pathname.startsWith('/') ? root : baseDirectory, decodeURIComponent(pathname.replace(/^\//, '').split('?')[0])) : source;
  assert(existsSync(file), `${source}: missing ${raw}`);
  if (fragment && file.endsWith('.html')) assert(contents.get(file)?.includes(`id="${fragment}"`), `${source}: missing anchor ${raw}`);
  checkedLinks++;
}
for (const [file, html] of contents) {
  const name = file.replace(root, '');
  for (const [pattern, reason] of forbidden) assert(!pattern.test(html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')), `${name}: ${reason}`);
  assert(/<html lang="en">/.test(html), `${name}: page language missing`);
  assert(html.includes('og:image'), `${name}: social image missing`);
  for (const link of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert(/rel="noopener noreferrer"/.test(link[0]), `${name}: external link without rel`);
  for (const button of html.matchAll(/<button\b[^>]*>[\s\S]*?<\/button>/g)) assert(/aria-label="|<span[^>]*>[^<]+</.test(button[0]) || /data-menu-label/.test(button[0]), `${name}: button without a name`);
  for (const script of html.matchAll(/<script\b[^>]*src="([^"]+)"/g)) assert(!/^https?:/.test(script[1]), `${name}: external script ${script[1]}`);
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (jsonLd) JSON.parse(jsonLd);
  assert(!/<!--#include|\{\{[^}]+\}\}/.test(html), `${name}: unresolved template`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${name}: expected one H1`);
  assert(html.includes('name="viewport"'), `${name}: viewport missing`);
  assert(html.includes('name="description"'), `${name}: description missing`);
  assert(html.includes('rel="canonical"'), `${name}: canonical missing`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((item) => item[1]);
  assert.equal(new Set(ids).size, ids.length, `${name}: duplicate element IDs`);
  const header = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0].replace(/ aria-current="page"/g, '');
  const footer = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0];
  assert(header && footer, `${name}: shared navigation missing`);
  commonHeader ??= header; commonFooter ??= footer;
  assert.equal(header, commonHeader, `${name}: inconsistent header`);
  assert.equal(footer, commonFooter, `${name}: inconsistent footer`);
  const active = [...html.matchAll(/aria-current="page"/g)].length;
  assert(active <= 1, `${name}: more than one active navigation link`);
  const base = html.match(/<base href="([^"]+)"/)?.[1] || '';
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) verifyLocal(file, match[1], base);
  for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) for (const entry of match[1].split(',')) verifyLocal(file, entry.trim().split(/\s+/)[0], base);
  for (const tag of html.matchAll(/<img\b[^>]*>/g)) assert(/\balt="/.test(tag[0]), `${name}: image missing alt`);
}
for (const file of files.filter((file) => file.endsWith('.css'))) {
  for (const match of readFileSync(file, 'utf8').matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) verifyLocal(file, match[1]);
}
const read = (file) => readFileSync(join(root, file), 'utf8');
const home = read('index.html');
const game = read('megablast-mayhem.html');
const padmara = read('padmara.html');
const nav = home.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
assert.equal([...nav.matchAll(/<li>/g)].length, 2, 'Primary navigation must have exactly Home and MegaBlast Mayhem');
assert(nav.includes('store.steampowered.com/app/4999100'), 'Steam purchase button missing from navigation');
assert(home.includes('Extraordinary Worlds.') && home.includes('Unforgettable Adventures.'), 'Homepage hero headline missing');
assert(game.includes('Cute fighters. Serious skills. Endless mayhem.'), 'Game tagline missing');
assert(game.includes('datetime="2026-10"') && !/October 30|Oct 30|2026-10-30/.test(game), 'Game release date should read October 2026');
for (const appId of ['4999100', '5035440', '5035450', '5035460']) assert(game.includes(`/app/${appId}/`), `Steam app ${appId} link missing`);
// The free demo shows only while config.mjs gives its link; while hidden, no page may mention it.
if (site.demo) assert(game.includes(site.demo), 'Free demo link missing');
else for (const [page, html] of contents) assert(!/5016620|free demo/i.test(html), `Hidden free demo still appears in ${page}`);
assert(game.includes('/bundle/84588/'), 'Explosive Visual Bundle link missing');
// Only bundles the studio has made public may be linked or named.
const shownBundles = new Set(publicBundles.map((bundle) => String(bundle.id)));
for (const [file, html] of contents) {
  for (const match of html.matchAll(/store\.steampowered\.com\/bundle\/(\d+)/g)) assert(shownBundles.has(match[1]), `${file.replace(root, '')}: links bundle ${match[1]}, which isn't public`);
  for (const bundle of bundles.filter((item) => item.hidden)) assert(!html.includes(bundle.name), `${file.replace(root, '')}: a hidden bundle appears on the page`);
}
assert(/<time datetime="2026-12-17T10:00:00-08:00">/.test(home) && /<time datetime="2027-01-04T10:00:00-08:00">/.test(home), 'Winter Celebration dates missing on the homepage');
// Nothing unfinished goes live: no title panels standing in for missing artwork, on any page.
for (const [file, html] of contents) assert(!/data-art-slot|class="art-slot/.test(html), `${file.replace(root, '')}: placeholder artwork panel on a published page`);
// The bundle's official product name, in text, labels and purchase buttons.
for (const [file, html] of contents) assert(!/(?<!MegaBlast Mayhem: )Explosive Visual Bundle/.test(html), `${file.replace(root, '')}: use the full name "MegaBlast Mayhem: Explosive Visual Bundle"`);
assert(home.includes('Buy MegaBlast Mayhem: Explosive Visual Bundle on Steam') && game.includes('Buy MegaBlast Mayhem: Explosive Visual Bundle on Steam'), 'Bundle purchase button must name the full bundle');
// Prices and discounts change on Steam, so none are hardcoded.
for (const [file, html] of contents) assert(!/[$€£]\s?\d|\d+\s?% off|-\d{1,2}%/i.test(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')), `${file.replace(root, '')}: a price or discount is hardcoded`);
assert(!files.some((file) => /winter-sale-social/.test(file)), 'Priced Winter Sale social images must stay off the site');
// FaeFera is no longer part of the public site (Dec 11, 2026).
assert(!files.some((file) => /fae-?fera/i.test(file)), 'A FaeFera file is still published');
for (const page of pages) assert(!/fae\s*-?fera/i.test(readFileSync(page, 'utf8')), `${page} still mentions FaeFera`);
// Older artwork that isn't part of the approved Steam capsule set (replaced Dec 11, 2026) must not come back.
const retiredArt = /(megablast-key-art|bamboo-harbor|crystal-caverns|eucalyptus-summit|frostpine-ridge|sunbaked-outback)\b/;
assert(!files.some((file) => retiredArt.test(file)), 'Retired artwork file is still published');
for (const page of pages) assert(!retiredArt.test(readFileSync(page, "utf8")), `${page} still uses retired artwork`);
// The trailer streams from Steam's store trailer; the unavailable YouTube upload stays off the site.
for (const [page, html] of contents) assert(!/youtube|706665070811152533/i.test(html), `${page} still links YouTube or the Steam Deck announcement that now redirects`);
assert(game.includes(`data-trailer="${site.trailer.hls}"`) && game.includes('megablast-trailer-poster.webp') && /Watch on Steam/.test(game) && /href="#trailer"/.test(game), 'Game page needs the Steam trailer player, its poster, the Watch on Steam link and the Watch trailer button');
// After January 4, 2027 the Winter Celebration switches back in the visitor's browser.
assert(/data-season-end="2027-01-04T10:00:00-08:00"/.test(home) && /data-season="standard"[^>]*hidden/.test(home), 'Homepage needs the standard Verdantia Remastered panel for after the Winter Celebration');
assert(/data-season-end="2027-01-04T10:00:00-08:00"/.test(game) && !game.includes('data-season="standard"'), 'Game page Winter Celebration needs its end date (its own Verdantia section is the standard view)');
assert(readFileSync(join(root, 'assets/js/site.js'), 'utf8').includes('[data-season-end]'), 'Seasonal switch script missing');
const announcement = 'store.steampowered.com/news/app/4999100/view/729183157176239238';
for (const [page, label] of [[home, 'homepage'], [game, 'game page'], [read('news.html'), 'news page']]) assert(page.includes(announcement), `Winter Celebration announcement link missing on the ${label}`);
assert(/<span>Read the announcement<\/span>/.test(home), 'Read the announcement button missing from the seasonal section');
// Expansion captures stay in their own expansion sections, and Akatsura is labeled as coming soon.
const band = (id) => game.slice(game.indexOf(`id="${id}"`), game.indexOf('</article>', game.indexOf(`id="${id}"`)));
assert(band('padmara').includes('padmara-gameplay') && band('padmara').includes('lotus-gardens'), 'Padmara captures belong in the Padmara section');
assert(!band('akatsura').includes('akatsura-gameplay') || band('akatsura').includes('coming soon'), 'Akatsura capture must be labeled coming soon');
const screens = game.indexOf('id="screens-title"') < 0 ? '' : game.slice(game.indexOf('id="screens-title"'), game.indexOf('</section>', game.indexOf('id="screens-title"')));
assert(!/padmara|lotus-gardens|akatsura/i.test(screens), 'The base-game gallery shows only Verdantia captures');
assert(game.includes('Online multiplayer is not included'), 'Online multiplayer disclaimer missing');
assert(game.includes('Unknown') && (site.deckAnnouncement ? game.includes(site.deckAnnouncement) : !game.includes('706665070811152533')), 'Steam Deck section incomplete, or its hidden announcement link still shows');
// Sylvaria released Dec 17, 2026; Akatsura shows Coming soon with no date (studio, Dec 18).
assert(/<span class="status status-available">.*?Available now<\/span><p class="expansion-kicker">Celtic-inspired · Sylvaria Expansion/.test(band('sylvaria')) && band('sylvaria').includes('Buy Sylvaria on Steam') && band('sylvaria').includes('datetime="2026-12-17"'), 'Sylvaria must show Available now, its release date and a buy button');
assert(band('akatsura').includes('Coming soon') && !/in development|to be announced/i.test(band('akatsura')), 'Akatsura must read Coming soon, not In development or to be announced');
for (const [page, html] of contents) assert(!/Sylvaria[^<]{0,40}targeting|Wishlist Sylvaria|Sylvaria is coming soon/i.test(html), `${page} still shows Sylvaria as upcoming`);
for (const [page, html] of contents) assert(!/Akatsura[\s\S]{0,200}(In development|to be announced)/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), `${page} still shows Akatsura as in development`);
assert(!/akatsura[\s\S]{0,400}datetime="20/i.test(game.slice(game.indexOf('id="akatsura"'), game.indexOf('id="akatsura"') + 1600)), 'Akatsura must not show a release date');
// Echoes of Verdantia is announced as coming soon. Its page says only what the studio has announced.
{
  const page = read(echoes.page);
  const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
  assert(page.includes('<span class="status status-coming">Coming soon</span>'), 'Echoes of Verdantia must show Coming soon');
  // Taro and Banjo are the two main protagonists (studio direction, Dec 23 2026): first, together, ahead of Wren and Koda.
  const order = ['<h3>Taro</h3>', '<h3>Banjo</h3>', '<h3>Wren</h3>', '<h3>Koda</h3>'].map((name) => main.indexOf(name));
  assert(order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1])), 'Echoes of Verdantia: heroes read Taro, Banjo, then Wren and Koda');
  assert(main.includes('id="trailer"') && main.includes('Concept trailer'), 'Echoes of Verdantia: the trailer is labelled a concept trailer');
  assert((main.match(/Main protagonist/g) || []).length === 2 && main.includes('The Whip Dancer'), 'Echoes of Verdantia: Taro and Banjo are the two main protagonists, and Banjo is The Whip Dancer');
  assert(home.includes(`href="${echoes.page}"`), 'Homepage must link to the Echoes of Verdantia page');
  assert(!/<time\b|20\d\d|Next Fest/.test(main), 'Echoes of Verdantia: no release date or event is announced yet');
  assert(/two players in online co-op/.test(main) && !/(?:three|four|3|4)[ -]player|up to (?:three|four|3|4)/i.test(main), 'Echoes of Verdantia: only two-player online co-op is announced');
  assert(!/Steam Deck (?:Verified|Playable)|tested on Steam Deck|60 ?FPS/i.test(main), 'Echoes of Verdantia: no Steam Deck test or performance claim');
  // No Steam link for it anywhere until its store page is public (set echoes.store in config.mjs).
  if (echoes.store) assert(page.includes(echoes.store) && /Wishlist on Steam/.test(page), 'Echoes of Verdantia wishlist button missing');
  else for (const [file, html] of contents) assert(!html.includes(`/app/${echoes.appId}`), `${file.replace(root, '')}: links the Echoes of Verdantia store page before it is public`);
}
// The support page answers Echoes of Verdantia questions without promising more than is announced.
{
  const page = read('support.html');
  const start = page.indexOf('id="echoes-of-verdantia"');
  assert(start > 0, 'Support page needs its Echoes of Verdantia section');
  const section = page.slice(start, page.indexOf('</section>', start));
  assert(/two players in online co-op/.test(section) && !/<time\b|20\d\d|Next Fest/.test(section), 'Support page: Echoes of Verdantia shows only announced facts, with no date');
  assert(!/@[\w-]+\.[a-z]{2,}/i.test(page.slice(page.indexOf('<main'), page.indexOf('</main>'))), 'Support page must not publish an email address');
}
// The header button sells MegaBlast Mayhem, so it says so on every page (the site covers more than one game).
assert(/<a class="nav-steam"[^>]*>[\s\S]*?<span>Buy MegaBlast Mayhem<\/span>/.test(home), 'Header Steam button must name MegaBlast Mayhem');
assert(padmara.includes('datetime="2026-11-10"'), 'Padmara release date incorrect');
assert(padmara.includes('Requires MegaBlast Mayhem on Steam'), 'DLC base-game requirement missing');
assert(readFileSync(join(root, 'assets/css/site.css'), 'utf8').includes('prefers-reduced-motion'), 'Reduced motion support missing');
// Unannounced bundles and projects never appear, in any words (only fingerprints of the names are kept).
for (const [file, html] of contents) assert(!mentionsPrivateName(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')), `${file.replace(root, '')}: names something the studio keeps private`);
// Steam news and patch notes: the version follows Steam's newest patch post, and nothing held back slips through.
assert.equal(site.version, newerVersion(currentVersion(steamData.posts), studioVersion), 'Displayed version must be the newer of the newest Steam patch post and the studio\'s own version');
assert(game.includes(`Version ${site.version} is the current public version on Steam.`) && game.includes('href="news.html#patch-notes"'), 'Game page must show the current version and link to the patch notes');
const newsPage = read('news.html');
if (latestPatch) assert(newsPage.includes('id="patch-notes"') && newsPage.includes(`data-steam-gid="${latestPatch.gid}"`) && newsPage.includes(latestPatch.url), 'News page must show the newest Steam patch notes');
for (const post of steamPosts.filter((item) => item.held)) for (const [file, html] of contents) assert(!html.includes(post.url), `${file.replace(root, '')}: shows a Steam post that was held back`);
for (const item of allNews.slice(0, 3)) assert(home.includes(`id="news-${item.id}"`), `Homepage latest news must show ${item.id}`);
// The Steam post formatter: escapes everything, drops pictures and videos, keeps only allowed links,
// and leaves out a line that breaks a content rule.
{
  const sample = '[h1]Fixes[/h1][list][*]Fixed [b]bombs[/b] <script>alert(1)</script>[*]Save 50% off today[*]See [url=https://store.steampowered.com/app/4999100/]the store[/url] or [url=https://example.com/x]elsewhere[/url][/list][img]{STEAM_CLAN_IMAGE}/1/a.png[/img][previewyoutube=abc;full][/previewyoutube]\nLine one\n\nLine two';
  let omitted = 0;
  const html = bbcodeToHtml(sample, { allowLink: (href) => href.startsWith('https://store.steampowered.com/'), keep: (part) => (textProblems(part.replace(/<[^>]+>/g, ' ')).length ? (omitted++, '') : part) });
  assert.equal(html, '<h3>Fixes</h3>\n<ul><li>Fixed <strong>bombs</strong> &lt;script&gt;alert(1)&lt;/script&gt;</li><li>See <a href="https://store.steampowered.com/app/4999100/" target="_blank" rel="noopener noreferrer">the store</a> or elsewhere</li></ul>\n<p>Line one</p>\n<p>Line two</p>', 'Steam post formatting changed unexpectedly');
  assert.equal(omitted, 1, 'A line with a price must be left out');
  console.log('PASS: Steam news formatter, content filter and version checked.');
}
const bytes = files.reduce((total, file) => total + statSync(file).size, 0);
console.log(`PASS: ${pages.length} pages share one header/footer; ${checkedLinks} local links/assets checked; metadata, product facts, store links and forbidden claims verified.`);
console.log(`PASS: All ${files.length} published files also match the repository-root copy, including index.html and .nojekyll.`);
console.log(`Deployment: ${(bytes / 1024 / 1024).toFixed(2)} MB. No production dependencies.`);

// Seasonal switch: run the real site.js against the built pages' dates with the clock set to key moments.
// A tiny stand-in for the page covers only what the seasonal code reads, so no browser or package is needed.
{
  const { runInNewContext } = await import('node:vm');
  const script = readFileSync(join(root, 'assets/js/site.js'), 'utf8');
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const newsHtml = readFileSync(join(root, 'news.html'), 'utf8');
  const attr = (source, name) => (source.match(new RegExp(`${name}="([^"]*)"`)) || [])[1];
  const season = { start: attr(html, 'data-season-start'), end: attr(html, 'data-season-end'), soon: attr(html, 'data-label-soon'), live: attr(html, 'data-label-live') };
  const news = { start: attr(newsHtml, 'data-news-start'), end: attr(newsHtml, 'data-news-end') };
  assert.equal(season.start, '2026-12-17T10:00:00-08:00', 'Winter Celebration must start Dec 17, 2026 at 10 AM Pacific');
  assert.equal(season.end, '2027-01-04T10:00:00-08:00', 'Winter Celebration must end Jan 4, 2027 at 10 AM Pacific');
  assert.deepEqual(news, { start: season.start, end: season.end }, 'Winter news card dates must match the seasonal section');
  for (const file of pages) {
    const text = contents.get(file).replace(/data-label-live="[^"]*"/g, '');
    assert(!/On now/.test(text), `${file}: the seasonal promotion reads as active before the page's script runs`);
  }
  const stub = () => new Proxy(function () {}, { get: (_, key) => (key === Symbol.toPrimitive ? () => '' : key === 'length' ? 0 : stub()), apply: () => stub(), construct: () => stub(), set: () => true, has: () => true });
  const simulate = (iso) => {
    const state = { eventHidden: false, standardHidden: true, eyebrow: 'Seasonal event', tag: 'Upcoming', archived: false };
    const panel = (key) => ({ get hidden() { return state[key]; }, set hidden(value) { state[key] = value; } });
    const wrap = { dataset: { seasonStart: season.start, seasonEnd: season.end }, querySelector: (selector) => selector.includes('"event"') ? panel('eventHidden') : selector.includes('"standard"') ? panel('standardHidden') : { dataset: { labelSoon: season.soon, labelLive: season.live }, set textContent(value) { state.eyebrow = value; } } };
    const card = { dataset: { newsStart: news.start, newsEnd: news.end }, querySelector: () => ({ set textContent(value) { state.tag = value; }, remove() { state.tag = null; } }), closest: () => ({ querySelector: () => null, closest: () => ({ hidden: false }) }) };
    const document = new Proxy(stub(), { get: (target, key) => key === 'querySelectorAll' ? (selector) => selector === '[data-season-end]' ? [wrap] : selector === '[data-news-end]' ? [card] : [] : key === 'querySelector' ? (selector) => selector === '[data-news-archive]' ? { prepend: () => { state.archived = true; } } : stub() : target[key] });
    const window = stub();
    runInNewContext(script, { document, window, Date: { now: () => Date.parse(iso), parse: Date.parse }, console });
    return state;
  };
  const expectations = [
    ['2026-12-12T12:00:00-07:00', { eventHidden: false, standardHidden: true, eyebrow: season.soon, tag: 'Upcoming', archived: false }],
    ['2026-12-17T09:59:59-08:00', { eventHidden: false, standardHidden: true, eyebrow: season.soon, tag: 'Upcoming', archived: false }],
    ['2026-12-17T10:00:00-08:00', { eventHidden: false, standardHidden: true, eyebrow: season.live, tag: 'On now', archived: false }],
    ['2027-01-04T09:59:59-08:00', { eventHidden: false, standardHidden: true, eyebrow: season.live, tag: 'On now', archived: false }],
    ['2027-01-04T10:00:00-08:00', { eventHidden: true, standardHidden: false, eyebrow: 'Seasonal event', tag: null, archived: true }],
  ];
  for (const [iso, expected] of expectations) assert.deepEqual(simulate(iso), expected, `Seasonal switch wrong at ${iso}`);
  console.log(`PASS: Winter Celebration switch checked at ${expectations.length} moments (before, at the 10 AM PT start, just before and at the Jan 4 10 AM PT end).`);
}
