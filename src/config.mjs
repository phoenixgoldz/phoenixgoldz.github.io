// Single source of truth for product facts, store links and release status.
import steamNews from './data/steam-news.json' with { type: 'json' };
import { currentVersion, newerVersion } from './steam-version.mjs';

// Set by the studio on Dec 31 2026 (v2.0.20.1 public on Steam).
export const studioVersion = '2.0.20.1';
// Update a status here and every page, card and badge follows.
export const site = {
  name: 'PhoenixGold Game Studios',
  url: 'https://phoenixgoldz.github.io',
  steam: 'https://store.steampowered.com/app/4999100/',
  // Free demo (Steam app 5016620). Steam opens the game's store page, where the demo's Download button sits.
  // Set this to null to hide every demo button again.
  demo: 'https://store.steampowered.com/app/5016620/',
  community: 'https://steamcommunity.com/app/4999100/discussions/',
  news: 'https://store.steampowered.com/news/app/4999100/',
  // The Steam Deck announcement (steamcommunity.com/games/4999100/announcements/detail/706665070811152533) now
  // redirects to the announcements list, so its button is hidden (Dec 11 2026). Set a working address to show it again.
  deckAnnouncement: null,
  steamSupport: 'https://help.steampowered.com/',
  // The trailer on MegaBlast Mayhem's Steam store page, streamed from Steam's video servers as HLS. Browsers that
  // can't play it get the Watch on Steam link instead. Since Dec 29 2026 the store page shows one trailer, the
  // "Chaos Trailer" (Steam movie 257599162); the poster is Steam's own thumbnail for it.
  // If the studio uploads a new store trailer, replace `hls` with the new movie's hls_h264 address and the poster.
  // The YouTube upload (5NC4f3ytp9U) was removed from the site on Dec 11 2026 because it showed "Video unavailable".
  trailer: {
    title: 'MegaBlast Mayhem Chaos Trailer',
    hls: 'https://video.akamai.steamstatic.com/store_trailers/4999100/2044363303/7936534a269a3b7ddc68c866888a0ae3b21d1168/1798532604/hls_264_master.m3u8?t=1798533403',
    poster: 'megablast-trailer-poster',
  },
  // The studio asked for the month only (Dec 11 2026), so no exact day appears on the site.
  release: { iso: '2026-10', label: 'October 2026', short: 'Oct 2026' },
  // The current public version follows the newest Steam patch post that names a version (src/data/steam-news.json,
  // refreshed by .github/workflows/steam-news.yml). studioVersion is the version the studio last set by hand; the site
  // never shows an older one than that, so a hand update stays even if the saved Steam posts are behind.
  version: newerVersion(currentVersion(steamNews.posts), studioVersion),
  fullTitle: 'Eucalyptus Edge: MegaBlast Mayhem',
};

// Status values: 'available' | 'coming' | 'development'. A 'coming' expansion shows its target date only if it has one
// (Akatsura has none: the studio shows it as Coming soon with no date, Dec 18 2026).
export const expansions = [
  {
    id: 'verdantia', name: 'Verdantia', edition: 'Verdantia Remastered', status: 'available', label: 'Available now',
    inspiration: 'Australia-inspired', accent: 'verdantia', art: 'verdantia-remastered-capsule', artAlt: 'MegaBlast Mayhem key art: Verdantia fighters charge across a festival arena',
    summary: 'The original adventure, remastered. Five sun-soaked regions, from Eucalyptus Summit to the Sunbaked Outback, now with a refreshed soundtrack and smoother performance.',
    included: 'Included with MegaBlast Mayhem', href: 'megablast-mayhem.html#verdantia', action: 'See what’s new',
  },
  {
    id: 'padmara', name: 'Padmara', edition: 'Padmara Expansion', status: 'available', label: 'Available now',
    inspiration: 'India-inspired', accent: 'padmara', art: 'padmara-key-art', artAlt: 'Padmara expansion key art',
    summary: 'Lantern-lit palaces, lotus gardens and festival streets. Four new fighters, five new arenas and a brand-new Region Tour.',
    appId: 5035440, store: 'https://store.steampowered.com/app/5035440/', released: { iso: '2026-11-10', label: 'November 10, 2026' },
    href: 'padmara.html', action: 'Explore Padmara',
  },
  {
    id: 'sylvaria', name: 'Sylvaria', edition: 'Sylvaria Expansion', status: 'available', label: 'Available now',
    inspiration: 'Celtic-inspired', accent: 'sylvaria', art: 'sylvaria-capsule', artAlt: 'Sylvaria expansion key art',
    summary: 'Ancient forests, carved runes and glowing Waystones. A new region of Verdantia to battle through.',
    // Released on Steam December 17, 2026 (studio, Dec 18; Steam's store page shows it released).
    appId: 5035450, store: 'https://store.steampowered.com/app/5035450/', released: { iso: '2026-12-17', label: 'December 17, 2026', short: 'Dec 17, 2026' },
    href: 'megablast-mayhem.html#sylvaria', action: 'Explore Sylvaria',
  },
  {
    id: 'akatsura', name: 'Akatsura', edition: 'Akatsura Expansion', status: 'coming', label: 'Coming soon',
    inspiration: 'Japanese-inspired', accent: 'akatsura', art: 'akatsura-capsule', artAlt: 'Akatsura expansion key art',
    summary: 'Festival nights, lantern-lit streets and mischievous yōkai. More to share when it’s ready.',
    appId: 5035460, store: 'https://store.steampowered.com/app/5035460/', action: 'Wishlist on Steam',
  },
];

// Bundles shown on the site. Add a bundle here only once the studio is ready to show it publicly
// (this repository is public). hidden: true keeps an entry off every page.
export const bundles = [
  { id: 84588, name: 'MegaBlast Mayhem: Explosive Visual Bundle', shortName: 'Explosive Visual', status: 'available', label: 'Available now', includes: ['verdantia', 'padmara'], art: 'bundle-explosive-visual', url: 'https://store.steampowered.com/bundle/84588/MegaBlast_Mayhem_Explosive_Visual_Bundle/' },
];
export const publicBundles = bundles.filter((bundle) => !bundle.hidden);

// Verdantia Winter Celebration and the Steam Winter Sale (dates from Valve and the studio).
// endsAt is the moment the homepage and game page switch back to the standard Verdantia Remastered
// panel in each visitor's browser: January 4, 2027 at 10 AM Pacific, when the event ends. No redeploy is needed.
// announcement: the official Steam announcement for the Winter Celebration (supplied by the studio, Dec 11 2026).
export const winter = { announcement: 'https://store.steampowered.com/news/app/4999100/view/729183157176239238?l=english', start: '2026-12-17T10:00:00-08:00', end: '2027-01-04', endsAt: '2027-01-04T10:00:00-08:00', label: 'December 17, 2026 at 10 AM Pacific (11 AM Mountain) to January 4, 2027 at 10 AM Pacific (11 AM Mountain)' };

// Eucalyptus Edge: Echoes of Verdantia, announced as coming soon (Dec 22 2026). Steam app 5946380.
// Its Steam store page isn't public yet, so `store` is null and no Steam or wishlist button shows for it.
// When the store page is live, set store to 'https://store.steampowered.com/app/5946380/' and rebuild:
// the wishlist buttons appear on its page and the homepage. No release date has been announced, so none is shown.
export const echoes = {
  name: 'Echoes of Verdantia', fullTitle: 'Eucalyptus Edge: Echoes of Verdantia', page: 'echoes-of-verdantia.html',
  status: 'coming', label: 'Coming soon', appId: 5946380, store: null,
  // Its Steam community hub opens with the store page. The support page links it only once `store` is set.
  community: 'https://steamcommunity.com/app/5946380/discussions/',
  tagline: 'The roots are waking. The world is coming apart.',
};

// Primary navigation stays short on purpose. Everything else lives in page links and the footer.
export const navigation = [
  ['home', 'index.html', 'Home'],
  ['game', 'megablast-mayhem.html', 'MegaBlast Mayhem'],
];

export const footerGroups = [
  ['Games', [['megablast-mayhem.html', 'MegaBlast Mayhem'], ['echoes-of-verdantia.html', 'Echoes of Verdantia'], ['megablast-mayhem.html#expansions', 'Expansions'], ['padmara.html', 'Padmara'], ['megablast-mayhem.html#bundles', 'Bundles']]],
  ['Studio', [['studio.html', 'About the studio'], ['news.html', 'News'], ['press.html', 'Press &amp; media']]],
  ['Help', [['support.html', 'Player support'], ['megablast-mayhem.html#steam-deck', 'Steam Deck'], ['health-warning.html', 'Health &amp; safety'], ['privacy.html', 'Privacy'], ['terms.html', 'Terms']]],
];

export const expansion = (id) => expansions.find((item) => item.id === id);
