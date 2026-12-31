# HUSSEIN NASEF — Portfolio (v2)

A minimal, immersive one-page portfolio in strict black, red and white:
giant ornate serif name, a faceted red shard emblem on a fixed canvas that
scales past the camera as you scroll, a text-only Selected Work list with
full-screen case overlays, a giant capabilities headline, an about column,
and a socials footer. All code is original; no external dependencies.

## Open it

Unzip, then open `index.html` in any modern browser. It works fully offline —
no CDNs, web fonts, images or build step. To publish, upload the folder to
any static host (Netlify, Vercel, GitHub Pages, shared hosting) as-is.

## Files

- `index.html` — structure and copy (hero, work list, capabilities, about, footer)
- `styles.css` — all styling: black/red/white, display-serif type, hidden scrollbar,
  preloader spinner, overlay and responsive/reduced-motion rules
- `script.js` — preloader timing, the 13 case studies (data + overlay, Esc/focus trap),
  and the canvas shard emblem with scroll-driven scale/alpha and pointer parallax

## Edit your info

- Phone / profile links: search `+201270193544` and `about.me/husseinnasef`
  in `index.html` and `script.js` (the `CONTACT` constant) and replace.
- Work rows: edit the list in `index.html`; keep each `data-case` index matched
  to the same entry in the `CASES` array in `script.js`, where titles,
  descriptions, discipline/craft/tools and panel words live.
- Bio and about copy: plain text in `index.html`.
- Colors: the `--red`, `--white` and `--black` variables at the top of `styles.css`.
- Emblem feel: shard shapes in `SHARDS`, scroll keyframes in `measure()`
  (scale/alpha per section), and rotation speed in `draw()` — all in `script.js`.

## Notes

- Respects `prefers-reduced-motion`: static emblem, no camera zoom.
- Canvas pauses while a case overlay is open or the tab is hidden, and caps
  devicePixelRatio for performance.
- Keyboard: Tab through work rows, Enter to open, Esc to close.
