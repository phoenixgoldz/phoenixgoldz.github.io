# Website artwork

## Where the site's artwork comes from

The official Steam art lives untouched in `assets/images/MM_steamCapsules/`. The build never edits or deletes that folder (see `preserved` in `scripts/build.mjs`). The site uses optimized WebP copies in `public/assets/images/`, made from these originals on Dec 11, 2026 (only `studio-emblem.webp`, the studio logo, comes from elsewhere):

| Site file | Made from (`assets/images/MM_steamCapsules/`) | Size used |
| --- | --- | --- |
| `verdantia-remastered-capsule.webp` | `main_capsule_1232x706.png` | 1232 × 706 (+ 640 px small) |
| `sylvaria-capsule.webp` | `Sylvaria_Main_Capsule_1232x706.png` | 1232 × 706 (+ small) |
| `akatsura-capsule.webp` | `Akatsura_Main_Capsule_1232x706.png` | 1232 × 706 (+ small) |
| `bundle-explosive-visual.webp` | `Bundle_Main_Capsule_1232x706.png` | 1232 × 706 (+ small). The art reads "Mayhem Bundle"; replace it with art showing the official name, MegaBlast Mayhem: Explosive Visual Bundle, when it exists. |
| `library-hero.webp` | `library_hero_3840x1240.png` | resized to 1920 × 620 (+ small) |
| `steam-deck-update.webp` | `Deck_Announcement_Header_1920x622.png` | resized to 1600 × 518 (+ small) |
| `megablast-logo.webp` | `library_logo_1280x720.png` | transparent edges trimmed, 900 px wide |
| `padmara-key-art.webp` | `Padmara_Main_Capsule_1232x706.png` | 1232 × 706 (+ small) |
| `padmara-poster.webp` | `Padmara_Vertical_Capsule_748x896.png` | 748 × 896 |
| `padmara-world.webp` | `Padmara_Library_Hero.png` | resized to 1920 × 620 (+ small) |
| `verdantia-arena.webp` | `page_background_1438x810.png` | 1438 × 810 (+ small) |
| `sylvaria-world.webp` | `Sylvaria_Page_Background_1438x810.png` | 1438 × 810 (+ small) |
| `steam-deck-cover.webp` | `Deck_Announcement_Cover_800x450.png` | 800 × 450 |
| `og-megablast-mayhem.jpg` | `main_capsule_1232x706.png` | center crop to 1200 × 630 (link previews) |
| `og-padmara.jpg` | `Padmara_Main_Capsule_1232x706.png` | center crop to 1200 × 630 (link previews) |

The site's older artwork (`megablast-key-art`, and the region scenes `eucalyptus-summit`, `crystal-caverns`, `bamboo-harbor`, `frostpine-ridge`, `sunbaked-outback`) was retired on Dec 11, 2026 because it isn't part of the approved Steam set. The build check fails if any of it comes back. The base game's key art is now `verdantia-remastered-capsule.webp` everywhere.

Art supplied by the studio on Dec 11, 2026 (originals kept outside the repository):

| Site file | Made from | Size used | Where it appears |
| --- | --- | --- | --- |
| `winter-celebration-banner.webp` | `winter-celebration-hero-1920x622.webp` | 1920 × 622 (+ small) | Winter Celebration banner, wider screens |
| `winter-celebration-2026.webp` | `winter-celebration-cover-800x450.webp` | 800 × 450 | Winter Celebration banner on phones; news card |
| `winter-background.webp` | `winter-sale-background-2000x1200.jpg` | resized to 1920 × 1152 (+ small) | Winter Celebration backdrop |
| `akatsura-gameplay.webp` | `akatsura-gameplay-1920x1080.png` | resized to 1600 × 900 (+ small) | Akatsura section, labeled in development |
| `padmara-gameplay.webp`, `lotus-gardens.webp` | Padmara in-game captures | as committed | Padmara section and Padmara page |

Echoes of Verdantia art supplied by the studio on Dec 22, 2026 (final Steam capsule set and development-build captures; originals kept outside the repository):

| Site file | Made from | Size used | Where it appears |
| --- | --- | --- | --- |
| `echoes-key-art.webp` | `main_capsule_1232x706.png` | 1232 × 706 (+ small) | Echoes page hero, homepage Coming soon section |
| `echoes-hero.webp` | `library_hero_3840x1240.png` | resized to 1920 × 620 (+ small) | Echoes page hero backdrop |
| `echoes-logo.webp` | `library_logo_full_1280x852.png` | resized to 900 × 599, transparent | Echoes page closing panel |
| `echoes-shot-sanctuary-snow.webp`, `echoes-shot-hollow-guardian.webp`, `echoes-shot-healing-wave.webp`, `echoes-shot-blighted-clearing.webp` | 1920 × 1080 in-game captures of Dec 26, 2026 (`01_sanctuary_snow`, `05_hollow_guardian_attack`, `07_healing_wave`, `03_blighted_clearing_fight`) | resized to 1600 × 900 (+ small) | Echoes page screenshots, labeled Work in progress |
| `og-echoes-of-verdantia.jpg` | `main_capsule_1232x706.png` | center crop to 1200 × 630 (link previews) | Echoes page link previews |

The priced Winter Sale social images are kept off the site because prices change on Steam.

Other bundle capsules in the originals folder are not used until the studio announces those bundles.

To swap one, export a new WebP with the same name into `public/assets/images/`, then run `npm run art && npm run build && npm run check`.

## Artwork still needed: Verdantia Remastered screenshots

The game page's screenshot gallery is ready for these in-game captures and stays off the page until
at least one is added. Put each into `public/assets/images/` with exactly this name, then run
`npm run art && npm run build && npm run check`. In-game captures only; promotional art never goes here.

| File name | Size (px) | What it shows |
| --- | --- | --- |
| `verdantia-gameplay-arena.webp` | 1920 × 1080 | Arena gameplay |
| `verdantia-chain-reaction.webp` | 1920 × 1080 | Chaos Bomb explosions and chain reactions |
| `verdantia-local-multiplayer.webp` | 1920 × 1080 | Local multiplayer on one screen |
| `verdantia-region-tour.webp` | 1920 × 1080 | Region Tour |
| `verdantia-fighter-select.webp` | 1920 × 1080 | Fighter selection |
| `verdantia-remastered.webp` | 1920 × 1080 | The Remastered presentation (menus, refreshed look) |

PNG works too (`npm run art` registers it), but WebP at quality about 82 keeps the page light.
Optional mobile versions: `<name>-small.webp`, 640 px wide, same proportions.

The build check fails if any published page shows a placeholder panel, so a missing file is never
replaced by a stand-in on the live site.
