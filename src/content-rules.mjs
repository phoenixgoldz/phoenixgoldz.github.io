// Product claims and wording the site must never show. scripts/check.mjs applies these to every
// built page, and src/steam-news.mjs applies them to each Steam post before it reaches a page,
// so a post that breaks a rule is trimmed or held back instead of failing the automatic update.
import { createHash } from 'node:crypto';
import { site, publicBundles, echoes } from './config.mjs';

// Rules check.mjs has always applied to whole pages.
export const forbidden = [
  [/Complete Collection|Definitive Edition|Final Edition/i, 'forbidden bundle naming'],
  [/v?2\.0\.18/, 'unreleased version mentioned'],
  [/Moanakai|Sukhara/i, 'paused expansion advertised'],
  [/Steam Deck Verified|Deck Verified|Verified on Steam Deck|Playable on Steam Deck/i, 'unofficial Steam Deck badge'],
  [/online multiplayer (?:is )?(?:available|supported)|play online with/i, 'online multiplayer claim'],
  [/coming nov(?:ember)? 13/i, 'stale Padmara date'],
  [/googletagmanager|google-analytics|gtag\(|facebook\.net|hotjar/i, 'tracking script'],
];

// The same claims check.mjs makes elsewhere in its page checks, written for plain text.
const months = 'Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?';
const textRules = [
  ...forbidden,
  [/[$€£]\s?\d|\d+\s?% off|-\d{1,2}%/i, 'price or discount'],
  [/On now/, 'reads as a live promotion'],
  [/youtube|706665070811152533/i, 'YouTube or the retired Steam Deck announcement'],
  [/fae\s*-?fera/i, 'FaeFera'],
  [/(?<!MegaBlast Mayhem: )Explosive Visual Bundle/, 'short bundle name'],
  [/Sylvaria[^<]{0,40}targeting|Wishlist Sylvaria|Sylvaria is coming soon/i, 'Sylvaria shown as upcoming'],
  [/Akatsura[\s\S]{0,200}(In development|to be announced)/, 'Akatsura shown as in development'],
  // Akatsura is Coming soon with no date on this site (studio, Dec 18 2026).
  [new RegExp(`Akatsura[^.\\n]{0,80}(?:\\b(?:${months})\\.?\\s+\\d{1,2}\\b|\\b20\\d\\d\\b)`, 'i'), 'Akatsura release date'],
  [/megablast-key-art|bamboo-harbor|crystal-caverns|eucalyptus-summit|frostpine-ridge|sunbaked-outback/, 'retired artwork'],
];

// Names the studio keeps private (unannounced bundles). This repository is public, so only their SHA-256
// fingerprints are kept here, never the names. To add one, hash the phrase after normalize(); remove its
// lines once the studio announces it.
const privateNames = new Set([
  '66015cdef53c50a52f34ebcf21a3e766c65d0435e0f66bff2befc266cdbacd31',
  '2ea4c8711b87cf32748d4aedcad4085e8f4c449d05e4baaae08fc68633e61aad',
  '67863cac1823e66388826fb1f22a12e8281d2ba92f6f7655a7f9433207cb7d4f',
  '6a72622abf9a68d4949bf600a0afc16b37950eafaeb8a80808a00aee5776c401',
]);
export const normalize = (text) => text.normalize('NFKD').toLowerCase().replace(/&amp;/g, '&').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
export function mentionsPrivateName(text) {
  const words = normalize(text).split(' ');
  for (let size = 2; size <= 3; size++) {
    for (let start = 0; start + size <= words.length; start++) {
      if (privateNames.has(createHash('sha256').update(words.slice(start, start + size).join(' ')).digest('hex'))) return true;
    }
  }
  return false;
}

// Every reason a piece of text (or a link) can't appear on the site. An empty list means it's fine.
export function textProblems(text) {
  const problems = textRules.filter(([pattern]) => pattern.test(text)).map(([, reason]) => reason);
  if (!site.demo && /5016620|free demo/i.test(text)) problems.push('free demo while it is hidden');
  for (const match of text.matchAll(/store\.steampowered\.com\/bundle\/(\d+)/g)) {
    if (!publicBundles.some((bundle) => String(bundle.id) === match[1])) problems.push('link to a bundle that is not public');
  }
  // Echoes of Verdantia's Steam page isn't linked until config.mjs gives its store address.
  if (!echoes.store && text.includes(`/app/${echoes.appId}`)) problems.push('Echoes of Verdantia store link before its page is public');
  if (mentionsPrivateName(text)) problems.push('private name');
  return problems;
}
