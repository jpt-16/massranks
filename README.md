# Mass Ranks

Static Next.js site for high school sports rankings with linked highlight film. All content is plain JSON in `/data`, so updating rankings 2-3x a week means editing a file and pushing; Vercel redeploys automatically.

## Updating a ranking
Open `data/rankings/<list>.json` and reorder `entries` (first = #1). Set `updated` to today (`YYYY-MM-DD`).
- New player? Add them to `data/players.json` first (use a lowercase-dashed `id`, and a `school` id from `data/schools.json`).
- Show movement arrows: paste the old order into `"previous": ["player-id", ...]`.
- Add a blurb under a name: `{ "player": "brady-scott", "note": "Threw for 3,000 yards." }`.

## Linking highlights
In `data/players.json`, fill the player's `highlights`:
```json
"highlights": [{ "url": "https://www.youtube.com/watch?v=VIDEOID", "title": "Junior season" }],
"links": { "instagram": "https://instagram.com/handle", "hudl": "https://hudl.com/..." }
```
YouTube plays inline (click-to-load, privacy mode). Hudl, Instagram, TikTok and X open in a new tab. A play button appears next to the player on every list.

## School logos
Every school shows a round badge. Until a logo is added it's a monogram in the school's color (set with `abbr`). To use a real logo:
1. Save the file (PNG, SVG or WebP, square-ish, 256px+ is plenty) to `public/logos/`, e.g. `public/logos/tabor.png`.
2. In `data/schools.json`, add `"logo": "/logos/tabor.png"` to that school.

Logos sit on a white circle so dark and light logos both read on the black site. `npm run check` fails if a logo path points to a missing file.

## Class rankings (2028, 2029, 2030...)
The home page has a "By class" section driven by `classes` in `data/site.json`. A class shows "Rankings coming soon" until a list exists for it. To publish one, create a ranking file with `"classYear": 2028` (e.g. `data/rankings/qb-2028.json`) and it replaces the placeholder automatically.

## New list / school / sport
- New list: add `data/rankings/<id>.json` (copy an existing one; `id` must match the file name).
- New school: add to `data/schools.json` with a hex `color`.
- New sport: add to `data/sports.json`, then use its id as `"sport"` in a ranking. Sport headings appear on the home page automatically once there is more than one.

`npm run check` validates every file (also runs before each build, so a typo fails the deploy instead of breaking the site).

## Accessibility
Built to WCAG 2.2 AA: skip link, labeled landmarks, current-page marker in the nav, visible keyboard focus, 44px tap targets, text that reflows at 320px and resizes to 200%, reduced-motion and high-contrast support, and descriptive link names ("Hudl profile for Brady Scott"). School logos are decorative because the school name is always written next to them. When adding highlights, give each a descriptive `title` (e.g. "Senior season") since screen readers read it. YouTube thumbnails and Hudl cards are keyboard-operable.

## Develop
```
npm install
npm run dev
```
Set the real domain in `data/site.json` (`url`) for correct share cards and sitemap.
