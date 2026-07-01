# Hamptons Hair Co — React Port

A 1:1 React conversion of the original single-file HTML site. No design,
copy, animation timing, or behavior has been changed — this is a structural
port only, from a static HTML/CSS/vanilla-JS page into a Vite + React app.

## What changed (and why)

The original page loaded Three.js, GSAP/ScrollTrigger, and Lenis via CDN
`<script>` tags and ran everything from one inline `<script>` IIFE. A React
app can't use global CDN scripts the same way, so:

- **`src/App.jsx`** — the original `<body>` markup, ported 1:1. Every
  section, id, class, inline style, and piece of copy is identical;
  `class` → `className`, `style="..."` strings → JS style objects, void
  elements self-closed, and external links got `rel="noopener noreferrer"`
  (same effective behavior as the original `rel="noopener"` plus the
  `<base target="_blank">` tag, which doesn't have a React/JSX equivalent so
  every external `<a>` now explicitly carries `target="_blank"` instead —
  they already did in the original markup).
- **`src/siteAnimations.js`** — the entire original script IIFE, ported
  near line-for-line. `THREE`, `gsap`, `ScrollTrigger`, `Lenis` are now real
  npm imports instead of CDN globals. The only *added* logic (clearly
  commented in the file) is teardown/cleanup: the original was a static
  page that never needed to "unmount," but a React effect can re-run (hot
  reload, StrictMode, route changes), so every ScrollTrigger, rAF loop, and
  Three.js renderer is now tracked and disposed in a returned cleanup
  function. This doesn't change any visible behavior on first load.
- **`src/index.css`** — the original `<style>` block contents, unchanged.

GLB model URLs, copy, colors, spacing, scroll-trigger thresholds, and every
animation value are exactly as in the original file.

## Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (outputs to dist/)
npm run preview  # preview the production build locally
```

Requires Node 18+.

## Responsiveness

All original responsive breakpoints (`max-width: 1024px`, `max-width:
768px`) are preserved unchanged in `src/index.css`, including the
mobile-specific gallery grid, hidden flyover/chair 3D sections on small
screens, and the touch-friendly cursor fallback (`cursor: auto` below
768px, since the custom cursor dot/ring is desktop-only in the original).
