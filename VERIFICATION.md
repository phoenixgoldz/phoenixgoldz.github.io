# Verification — studio website overhaul (review branch)

Checked December 11, 2026 on branch `feature/studio-website-overhaul`. Results are from tools that ran; nothing here is estimated.

| Check | Tool | Result |
| --- | --- | --- |
| Build | `npm run build` (Node 22) | 11 pages, 3 legacy routes, `/pages/` redirects, sitemap |
| Site checks | `npm run check` | PASS: 27 HTML files share one header and footer; 863 local links and assets resolve; one H1 per page; metadata, product facts, Steam links and forbidden claims verified; no placeholder art panels on any page; full bundle name everywhere; no hardcoded prices or discounts; launch shown as October 2026; Padmara and Akatsura captures inside their own sections; root copy matches `dist/` |
| HTML validity | html-validate 9 (recommended rules) | 0 errors on all generated pages, including `/pages/` redirects |
| Accessibility rules | axe-core 4 in jsdom (WCAG 2.0/2.1 A and AA plus best practice; colour contrast excluded because jsdom has no layout) | 0 violations on all 14 root pages |
| Winter Celebration switch | `site.js` run in jsdom with the clock set to Dec 12 2026, Dec 17 2026 11:30 AM MST, Jan 4 2027 11:30 PM PST and Jan 5 2027 12:00:01 AM PST | Before: "Starts December 17", news tag "Upcoming". During: "On now". After: Winter panel hidden, standard Verdantia Remastered panel shown on the homepage, Winter panel hidden on the game page, news card moved to Recent news with its tag removed |
| Winter switch in the build check | `npm run check` | Runs the real `site.js` with the clock at Dec 12 2026, Dec 17 2026 9:59:59 AM PST, 10:00:00 AM PST, Jan 4 2027 11:59:59 PM PST and Jan 5 2027 12:00:00 AM PST. Before the start: "Starts December 17", news tag "Upcoming". From 10 AM: "On now". From Jan 5: Winter panel hidden, standard Verdantia Remastered panel shown, news card moved to the archive. Also fails if any page reads "On now" before the script runs. PASS |
| Approved artwork only | `npm run check` | Fails if any retired non-Steam artwork file is published or referenced. PASS |
| Repeated builds | Ran `npm run build` three times, plus with a stray file under `assets/images/` and with a hand-edited root `index.html` and `dist/` deleted | Stray file left in place with a warning; hand-edited file not overwritten and the build stopped with instructions; SHA-256 of all 90 files in `assets/images/MM_steamCapsules/` unchanged after every build |
| Text contrast | Calculated from the CSS colour values | Lowest pair 5.61:1 (small print on cards); body text 10.22:1; gold on charcoal 11.77:1 |
| Page weight | `npm run check` | 7.00 MB for the generated site, no production dependencies, no external scripts. The original Steam art folder (239 MB) is served separately from `assets/images/MM_steamCapsules/` |

Not run in this session: rendering in Chromium or Firefox, Lighthouse, and measured layouts at specific screen widths, because no browser engine was available here. Run `npm run dev` and check the page in a browser before publishing.
