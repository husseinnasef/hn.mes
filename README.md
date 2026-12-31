# HUSSEIN NASEF — Portfolio Website

A complete, original, immersive static portfolio in black, red and white.
No dependencies, no CDNs, no web fonts, no external images — it works fully offline.

## Open it
Double-click `index.html`, or serve the folder:

```bash
cd hussein-nasef-website
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy it (free options)
Upload the whole folder (or the ZIP contents) to any static host:
- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the folder or ZIP.
- **GitHub Pages** — push the files to a repo and enable Pages on the branch.
- Any shared hosting — upload via FTP into `public_html`.

No build step is required.

## Edit your information
All content lives in three plain files:

| File | What to edit |
|---|---|
| `index.html` | Name, tagline, disciplines, tools, phone, links |
| `styles.css` | Colors (top `:root` variables: `--red`, `--black`, `--white`), spacing, type sizes |
| `script.js` | Preloader speed, particle count/colors, cursor, horizontal showcase, counters |

Quick edits:
- **Phone:** search `+201270193544` in `index.html` (3 places: nav, contact link, display text).
- **Profile link:** search `about.me/husseinnasef`.
- **Accent color:** change `--red` / `--red2` in `styles.css`.
- **Discipline cards / showcase panels:** copy an existing `<article class="card">` or `<article class="panel">` block in `index.html` and change the text.

## Features
Preloader with percentage + name reveal · huge outlined typography · animated
canvas particle stage (red/white, mouse-reactive) · custom cursor that grows on
interactive elements (desktop) · scroll progress bar · parallax orbs · marquee
bands · IntersectionObserver reveals · discipline cards with hover tilt + red
sweep · horizontal showcase driven by vertical scroll (also draggable) ·
animated counters · sticky nav with phone CTA · giant footer contact ·
fully responsive · keyboard focus states · `prefers-reduced-motion` respected.

## Files
- `index.html` — page structure & content
- `styles.css` — all styling/animation
- `script.js` — all interaction
- `README.md` — this file
