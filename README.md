# acemate — Professional Education landing clone

A static, dependency-free clone of the [acemate.ai/de/professional-education](https://acemate.ai/de/professional-education) page (the "Akademien & Weiterbildung" landing page), including the `#how-it-works` section.

## What this is

Plain HTML/CSS/JS reproducing the page's content, copy (German), layout, and visual design language (navy gradient panels, rounded cards, the sand/blue color system) — built from the original page's German source copy and component structure. No build step required.

## Structure

- `index.html` — full page markup, section by section (hero, why-now, quote, platform cycle, verticals, before/after, deep-dive, how-it-works, control & security, trust band, final CTA, footer)
- `styles.css` — design tokens and layout
- `script.js` — scroll-reveal, nav state, and the two interactive click-through panels (platform cycle stations, how-it-works steps)

## Running it

Just open `index.html` in a browser, or serve the folder statically:

```bash
python3 -m http.server 8000
```

## Notes

- The original page uses complex scroll-driven/pinned animations (Framer Motion) and real photography served from Cloudflare Images; this clone reproduces the same information architecture and visual language with simplified CSS transitions and illustrative SVG/gradient graphics instead, since it has no framework or image pipeline behind it.
- All links are placeholders (`#`) — this is a static content/design clone, not a functioning product.
