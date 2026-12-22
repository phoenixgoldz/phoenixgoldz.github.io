# PhoenixGold Game Studios

The official website of PhoenixGold Game Studios, home of **Eucalyptus Edge: MegaBlast Mayhem** and its expansions. A responsive, accessible static site for GitHub Pages, with no production dependencies.

## Preview and build

Requires Node.js 22 or later. No dependency installation is needed.

```sh
npm run dev
```

Open `http://127.0.0.1:4173`. Changes in `src/` and `public/` rebuild automatically; refresh the browser to see them. Use `Ctrl+C` to stop the server.

```sh
npm run build
npm run check
```

The complete deployable site is in `dist/` and is also generated at the repository root. This keeps GitHub Pages working when it publishes directly from `main` / `(root)`. You can open `index.html` or `dist/index.html` directly for an offline preview; image, font, navigation, and stylesheet URLs are relative.

## Organization

```text
.github/workflows/deploy.yml  Optional, manually triggered Actions deployment
src/
  config.mjs                 Steam links, release status, expansions, bundles, navigation
  news.mjs                   News entries (newest first)
  layout.mjs                 Shared document, navigation, footer and structured data
  components.mjs             Image, artwork slot, button, badge and trailer markup
  blocks.mjs                 Expansion cards, news cards, bundle comparison, Steam Deck
  images.json                Image dimensions for responsive markup (npm run art updates it)
  pages/                     Home, game, Padmara, news, studio, support, press, policies
  content/                   Existing legal and health policy text
public/
  assets/css/site.css        Shared visual system and responsive layouts
  assets/js/site.js          Mobile menu, opt-in trailer, image gallery
  assets/fonts/              Self-hosted fonts and their OFL licenses
  assets/images/             Optimized artwork and smaller mobile variants
  assets/favicon.svg         Studio favicon
  robots.txt
scripts/
  build.mjs                  Static page generation
  check.mjs                  Navigation, links, images, product facts and forbidden claims
  register-art.mjs           Registers artwork dropped into public/assets/images
  serve.mjs                  Local preview server
dist/                        Generated, ready-to-publish site
index.html, *.html           Generated root pages for branch-based GitHub Pages
assets/, pages/              Generated root assets and legacy redirects
.nojekyll                    Serve generated HTML without a Jekyll theme
```

Keep navigation changes in `src/config.mjs` and `src/layout.mjs`. Every page, including policy pages and legacy routes, is generated with the same header and footer. Edit `src/` or `public/`, then rebuild. Do not edit generated HTML, `assets/`, `pages/`, or `dist/` directly. The check command verifies that the root publication matches every file in `dist/`.

The build is safe to run repeatedly. At the repository root it only replaces or removes files that the previous build published (it reads the old `dist/` list first), it stops instead of overwriting any other file in its way, and it never touches `assets/images/MM_steamCapsules/`. Files it doesn't recognise under `assets/` or `pages/` are left alone and listed as a warning. If you delete `dist/`, restore it with `git checkout -- dist` before building.

The Winter Celebration panel switches back to the standard Verdantia Remastered panel in each visitor's browser after January 4, 2027 (Pacific time), using `winter.endsAt` in `src/config.mjs`. No redeploy is needed. Without JavaScript the Winter panel stays visible.

## Product status and news

All product facts live in `src/config.mjs`. Change a status there and every card, badge, button and page follows:

- `expansions`: `status` is `available`, `coming` or `development`. Coming expansions show a wishlist button and their target date if they have one; in-development expansions show no date. Sylvaria is `available` (released Dec 17, 2026); Akatsura is `coming` with no date.
- `bundles`: a bundle gets a Steam button only when it has a `url` and `status: 'available'`.
- `site.version`: the current public game version.

To publish news, add an object at the top of `src/news.mjs`. Use `status: 'scheduled'` for dated plans (shown as Upcoming) and `published` for things that have happened. Link each item to its official Steam page or announcement.

### Echoes of Verdantia (coming soon)

`echoes-of-verdantia.html` announces Eucalyptus Edge: Echoes of Verdantia (Steam app `5946380`). Its facts live in `echoes` in `src/config.mjs` and its page in `src/pages/echoes.mjs`. While `echoes.store` is `null` the site shows no Steam or wishlist button for it. When its Steam store page is public, set `store` to `https://store.steampowered.com/app/5946380/`, then run `npm run build` and `npm run check`. The check fails if the page shows a release date, more than two-player co-op, or a Steam Deck test claim before the studio announces one.

Steam app IDs: base game `4999100`, demo `5016620` (set `site.demo` to `null` in `config.mjs` to hide it), Padmara `5035440`, Sylvaria `5035450`, Akatsura `5035460`. Bundles: MegaBlast Mayhem: Explosive Visual Bundle `84588`. Bundles marked `hidden: true` in `config.mjs` stay off every page.

## Adding official artwork

Artwork that hasn't been added yet appears as a styled title panel (`data-art-slot` in the HTML). To add a piece:

1. Copy the file into `public/assets/images/` using the exact file name listed in `docs/ARTWORK.md`. WebP, JPG and PNG all work. Never edit the originals in your artwork library; copy them.
2. Optional: add a smaller mobile version named `<name>-small.webp` (about 640 px wide).
3. Run `npm run art`, then `npm run build` and `npm run check`.

The markup never crops or stretches capsule art, logos or key art; it keeps each image's own proportions.

## Accessibility and performance

- Responsive layouts, touch-friendly controls, and a collapsible mobile navigation menu.
- Native links, a skip link, visible keyboard focus, semantic headings, and active-page indicators.
- Useful content and navigation without JavaScript; FAQs use native `details` elements.
- A keyboard-accessible image dialog with Escape, arrow keys, and focus restoration.
- Reduced-motion support and no autoplaying background media.
- Responsive WebP images, explicit image dimensions, lazy loading below the fold, and locally served fonts.
- The trailer streams from Steam (the store page's gameplay trailer, HLS) only after the visitor presses play. Browsers that can't play it show a Watch on Steam link. To change it, edit `trailer` in src/config.mjs.
- No analytics, tracking scripts, signup forms, account system, or payment handling.
- Structured data (Organization, VideoGame), Open Graph images, canonical URLs and a sitemap on every indexable page.

Existing privacy, terms, and health policy wording has been retained with shared styling.

## Deploy

The current site uses GitHub Pages **Deploy from a branch → main → /(root)**. Run `npm run build` and `npm run check`, then commit and push the changes, including generated root pages, `assets/`, `pages/`, and `.nojekyll`. GitHub's normal Pages deployment publishes them automatically. A root `index.html` ensures visitors see the website instead of a themed README.

The optional Actions workflow can also build, check, and deploy **only `dist/`**. It runs manually from the Actions tab; it does not compete with normal branch publishing on every push. To use it, set the Pages publishing source to **GitHub Actions** first. The branch deployment does not depend on that optional workflow.

Old root routes (`Studio.dc.html` and `eucalyptus-edge.html`) and previous `/pages/` addresses redirect to the updated site. FaeFera is no longer part of the studio's public site (removed Dec 11, 2026; its old files remain in Git history). A shared 404 page handles missing addresses on GitHub Pages.

## Ownership

Game names, branding, and artwork belong to PhoenixGold Game Studios. Font licenses are included beside the locally hosted font files. No new general-purpose license is assigned by this redesign.
