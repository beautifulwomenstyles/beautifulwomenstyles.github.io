# Beautiful Women Style — beautifulwomenstyles.github.io

Static GitHub Pages site for the Beautiful Women Style project. Pure HTML + CSS + JS + images, no build step, no framework, no server-side code.

## Structure

- `index.html` — homepage: tagline, filter pills, grid of all 602 looks, Collections section
- `looks/<slug>.html` — one page per look: title, board link, publish date, main photo, Related Looks, Previous / Next
- `boards/<slug>.html` — one page per board (7 boards), listing that board's looks
- `assets/css/style.css`, `assets/js/main.js`, `assets/js/track.js`
- `assets/img/img-01.jpg` … `assets/img/img-602.jpg` — our own AI-generated pin images (see `image-map.md`)
- `privacy.html`, `sitemap.xml`, `rss.xml`

## Ads

Each look page has three Adsterra slots (`look-top`, `look-mid`, `look-bottom`, 300x250 iframe). The homepage and board pages have one slot below the grid (`below-grid`). Unfilled slots are hidden by `main.js` after 8 seconds. No "Ad" / "Sponsored" label text is shown.

IMPORTANT: the ad snippet currently uses the Adsterra key copied from the example site (womencasualchic.github.io) because Edward asked to copy those ads exactly. That key belongs to the example site's Adsterra account, so any revenue from these slots goes to that account, not to Edward. Replace the key in the `atOptions` snippet with Edward's own Adsterra key before relying on ad earnings.

## Tracking

`assets/js/track.js` keeps events only in `window.__bwsTrack` for the visit (`TRACK_URL` is empty); nothing is sent anywhere.

## Deploy

1. Create the public repo `beautifulwomenstyles.github.io` under the GitHub account `beautifulwomenstyles`.
2. Push this folder's contents to the repo's `main` branch.
3. Enable GitHub Pages (Settings → Pages → Deploy from branch, `main` / root).
4. The site will be live at https://beautifulwomenstyles.github.io/

## Images

All 602 images are our own AI-generated pin images, first published on Pinterest (8 on 2026-11-29, 7 on 2026-11-30, 22 on 2026-12-01, 22 on 2026-12-02, 22 on 2026-12-03, 22 on 2026-12-04, 2 on 2026-12-05, 22 on 2026-12-06, 22 on 2026-12-07, 22 on 2026-12-08, 9 on 2026-12-09, 22 on 2026-12-11, 22 on 2026-12-12, 16 on 2026-12-13, 22 on 2026-12-17, 22 on 2026-12-18, 16 on 2026-12-19, 22 on 2026-12-20, 22 on 2026-12-21, 16 on 2026-12-22, 22 on 2026-12-23, 22 on 2026-12-24, 22 on 2026-12-25, 22 on 2026-12-26, 22 on 2026-12-27, 22 on 2026-12-28, 22 on 2026-12-29, 22 on 2026-12-30, 22 on 2026-12-31, 22 on 2027-01-01, 22 on 2027-01-02). See `image-map.md` for the source filename, title and board of each image.
