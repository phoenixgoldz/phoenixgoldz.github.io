import { winter } from './config.mjs';

// Hand-written news entries, newest first. Add a new object at the top to publish an item.
// status: 'published' for things that happened, 'scheduled' for dated plans.
// Keep every entry to facts the studio has announced; link to the official source.
// Steam announcements and patch notes appear on their own (src/steam-news.mjs). steamPost is the number at the
// end of the Steam post's address (…/view/NUMBER) that an entry already covers, so it isn't shown twice.
export const news = [
  {
    id: 'winter-celebration-2026', date: '2026-12-17', end: '2027-01-04', startsAt: '2026-12-17T10:00:00-08:00', endsAt: '2027-01-04T10:00:00-08:00', dateLabel: 'Dec 17, 2026 – Jan 4, 2027', status: 'scheduled', category: 'Event',
    title: 'Verdantia Winter Celebration 2026', art: 'winter-celebration-2026',
    // Dates and the 10 AM Pacific start come from the studio and Valve's Winter Sale notice (Dec 11, 2026).
    summary: 'Verdantia celebrates the season from December 17, 2026 at 10 AM Pacific to January 4, 2027 at 10 AM Pacific, alongside the Steam Winter Sale.',
    link: winter.announcement, linkLabel: 'Read the announcement', steamPost: '729183157176239238',
  },
  {
    // Public on Steam since December 31, 2026 (Steam BuildID 27821045, studio, Dec 31 2026).
    id: 'v2-0-20-1', date: '2026-12-31', dateLabel: 'Dec 31, 2026', status: 'published', category: 'Update',
    title: 'Version 2.0.20.1: easier to see, your call when you’re out', art: 'verdantia-remastered-capsule',
    summary: 'The current public version draws fighters larger, adds P1–P4 badges overhead, calms the arena floors and lets you watch the bots or restart once every player is out. It also fixes the Precision Blast achievement.',
    link: 'https://store.steampowered.com/news/app/4999100/', linkLabel: 'Read the patch notes', steamPost: '661629802033188478',
  },
  {
    // Released December 17, 2026 (studio, Dec 18).
    id: 'sylvaria-released', date: '2026-12-17', dateLabel: 'Dec 17, 2026', status: 'published', category: 'Expansion',
    title: 'Sylvaria is out now', art: 'sylvaria-capsule',
    summary: 'The Celtic-inspired Sylvaria expansion is available now on Steam.',
    link: 'https://store.steampowered.com/app/5035450/', linkLabel: 'Get Sylvaria on Steam',
  },
  {
    // Public on Steam since December 17, 2026 (studio records, checked Dec 31 2026).
    id: 'v2-0-20', date: '2026-12-17', dateLabel: 'Dec 17, 2026', status: 'published', category: 'Update',
    title: 'Version 2.0.20: fighter animation and arena fixes', art: 'verdantia-remastered-capsule',
    summary: 'This update fixed fighter animations, renamed Crystal Mine to Crystal Caverns and rotates each region’s battle music. Full patch notes are on Steam.',
    link: 'https://store.steampowered.com/news/app/4999100/', linkLabel: 'Read the patch notes', steamPost: '661629802033184991',
  },
  {
    id: 'v2-0-17', date: '2026-12-10', dateLabel: 'Dec 10, 2026', status: 'published', category: 'Update',
    title: 'Version 2.0.17: Sylvaria compatibility update', art: 'sylvaria-world',
    summary: 'This update prepared MegaBlast Mayhem for the Sylvaria expansion. Full patch notes are on Steam.',
    link: 'https://store.steampowered.com/news/app/4999100/', linkLabel: 'Read the patch notes', steamPost: '729183157176238159',
  },
  {
    id: 'steam-deck-tested', date: '2026-12-09', dateLabel: 'Dec 9, 2026', status: 'published', category: 'Steam Deck',
    title: 'Developer-tested on Steam Deck OLED', art: 'steam-deck-cover',
    summary: 'MegaBlast Mayhem has been played and tested by the studio on a physical Steam Deck OLED through Proton. The official Steam Deck rating is still Unknown.',
    // The original announcement link now redirects to the announcements list (Dec 11 2026), so this card points to Steam news.
    link: 'https://store.steampowered.com/news/app/4999100/', linkLabel: 'See Steam news', steamPost: '706665070811152533',
  },
  {
    id: 'verdantia-remastered', date: '2026-12-09', dateLabel: 'Dec 9, 2026', status: 'published', category: 'Free update',
    title: 'Verdantia Remastered is live', art: 'verdantia-remastered-capsule',
    summary: 'A free update for every player: 24 updated music tracks, more efficient memory and soundtrack streaming, refined menus and touchscreen support.',
    link: 'https://store.steampowered.com/news/app/4999100/', linkLabel: 'See the update',
  },
  {
    id: 'padmara-release', date: '2026-11-10', dateLabel: 'Nov 10, 2026', status: 'published', category: 'Expansion',
    title: 'Padmara is available now', art: 'padmara-key-art',
    summary: 'The first expansion brings four new fighters, five new arenas and a new Region Tour inspired by India’s palaces, gardens and festivals.',
    link: 'https://store.steampowered.com/app/5035440/', linkLabel: 'Get Padmara on Steam',
  },
  {
    id: 'launch', date: '2026-10', dateLabel: 'Oct 2026', status: 'published', category: 'Launch',
    title: 'MegaBlast Mayhem launches on Steam', art: 'library-hero',
    summary: 'Eucalyptus Edge: MegaBlast Mayhem, the studio’s first commercial release, is available on Steam for Windows PC.',
    link: 'https://store.steampowered.com/app/4999100/', linkLabel: 'View on Steam',
  },
];
