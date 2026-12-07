# AGENT.md

## Purpose
Single-page bilingual (English / Nepali) website for an astrologer: services, process, FAQ, and WhatsApp booking with prefilled messages.

## Hard rules
- Static only: HTML, CSS, vanilla JS. No frameworks, no build step, no backend, no trackers.
- Must work on GitHub Pages: relative paths only (no leading `/`).
- Mobile-first. Test at 360px, 768px, 1280px.
- Never hard-code the phone number outside `js/config.js`.
- Every user-facing string lives in `js/i18n.js` in BOTH `en` and `ne`. Services arrays must stay the same length and order.
- Escape any text inserted via innerHTML (use `esc()` in main.js).
- Keep accessibility: alt text, focus styles, aria-labels, `prefers-reduced-motion`.

## Files
- `index.html`: structure, empty containers filled by JS
- `css/style.css`: all styling; colors are CSS variables in `:root`
- `js/config.js`: WhatsApp number, name, location, hours (EDIT HERE)
- `js/i18n.js`: all text, both languages
- `js/main.js`: rendering, language toggle, menu, WhatsApp link and form logic

## Common changes
- Number/name/hours: `js/config.js`. Wording or fees: `js/i18n.js`. Colors: `:root` in `style.css`.
- New service: add one entry to `services` in both languages and one glyph to `GLYPHS`.

## Before each commit
Links open WhatsApp with the right text; both languages complete; no console errors; no absolute paths; layout fine at 360px.

## Photo
`CONFIG.photo` points to the astrologer photo. If the file is missing, the placeholder in `#photo` stays. Keep the image under ~300 KB.
