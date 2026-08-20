# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page marketing site for **Manzil Jamil Technical Services LLC** — an interior fit-out and
villa renovation contractor in Dubai and Abu Dhabi. Static Vite + React + TypeScript, no backend,
no router, no data fetching. Everything renders from a local constants file.

Spelling matters: the brand is **Manzil Jamil**, not "Manzil Zamil". The parent directory on disk
is still misspelled; the codebase is not.

## Commands

```bash
npm run dev        # Vite dev server on http://0.0.0.0:3000 (strictPort — fails if 3000 is taken)
npm run build      # production build to dist/
npm run typecheck  # tsc --noEmit
```

There is **no test framework and no linter** configured. `npm run typecheck` is the only automated
check — run it after any change. Don't add a test runner unless asked.

## Architecture

### Content lives in one file

`src/data.ts` exports every piece of copy, imagery and contact detail on the site: `IMG`, `CONTACT`,
`NAV_LINKS`, `SERVICES`, `PROJECTS`, `PROCESS`, `TESTIMONIALS`, `STATS`, `IG_POSTS`, `MARQUEE_A/B`.
Components import from it and own only layout and motion.

To change what the site *says*, edit `src/data.ts`. To change how it *behaves*, edit a component.
Cross-references matter — `IG_POSTS` and `PROJECTS` both reference `IMG.*`, so editing `IMG` once
propagates everywhere.

### Theming: relational inversion, not a repaint

`src/index.css` defines the palette as Tailwind v4 `@theme` tokens (`--color-ink`, `--color-sand`,
`--color-brass`, …). Light mode is implemented by **redefining what those tokens resolve to** under
`[data-theme="light"]`, not by adding light-mode classes.

This works because every surface in the design is a *pair* — `bg-ink`/`text-sand`,
`bg-sand`/`text-ink`, `bg-brass`/`text-ink`. Flipping the token values inverts the whole
composition coherently, including the deliberate light interludes (`Process`, `Testimonials`
cards), which become the dark interludes.

Consequences to respect:

- **Never hardcode a hex value in a component.** It won't flip, and it will break one theme.
- The theme selectors are attribute-based, not `:root`-only, so **any subtree can opt back in** with
  `data-theme="dark"`. This is how content over photography stays readable — a photo doesn't have a
  theme, so its scrim and caption must not flip. Currently pinned dark: the whole `Hero` section,
  the `About` caption bar, the `InstaGrid` hover scrim, and the `Projects` card image wrapper.
- `--color-brass` is **darker in light mode** (`#8a6b28`) than dark mode (`#c9a24b`) so it clears
  WCAG AA 4.5:1 on the near-white ground; `--color-brasslight` is darker still. "Light" here means
  higher emphasis, which on a pale ground reads darker. Re-check contrast if you change them.
- `--color-scrim` / `--color-onscrim` are fixed and never flip.
- `src/lib/theme.ts` owns the toggle; an inline script in `index.html` sets `data-theme` **before
  first paint** so a returning light-mode visitor sees no dark flash. That script must stay inline
  and dependency-free — moving it into the bundle makes it too late to work.

### Motion: three layers

1. **`src/lib/motion.ts`** — registers GSAP plugins and exports the house easing curves `EASE`,
   `EASE_HEAVY`, `EASE_SNAP` (CustomEase). Prefer these over `power2/3/4.out`; the stock curves are
   what make motion read as generic. Also exports `prefersReducedMotion()`, `scrambleIn()`,
   `scrollToId()`.
2. **`src/lib/smoothScroll.ts`** — Lenis owns the scroll position for the whole session, driven by
   GSAP's ticker. **Do not register a `ScrollTrigger.scrollerProxy`.** Lenis scrolls the real
   window, so a proxy points ScrollTrigger at a scroller that doesn't exist and silently breaks
   every pinned section. Anything that programmatically scrolls must route through
   `smoothScrollTo()` or it will fight Lenis and stutter.
3. **`src/lib/useReveals.ts`** — `useSectionReveals(ref)` scans a section for data attributes and
   wires the scroll animations. This is a **declarative vocabulary**; reach for the treatment that
   matches what the element is rather than applying `.reveal` to everything:

   | Marker | Effect |
   |---|---|
   | `.reveal` (+ `data-delay`) | fade-up |
   | `.reveal-line` | line-mask reveal of first child |
   | `[data-scramble="TEXT"]` | glyph-scramble decode |
   | `[data-wipe="up\|left\|right"]` | clip-path uncover, counter-scales inner media — for images |
   | `[data-stagger="0.08"]` | sequences direct children |
   | `[data-rise]` | per-word rise for headings (words, not characters — character splitting hurts screen readers) |
   | `[data-drift="8"]` | scrubbed parallax; wrap in `[data-drift-wrap]` |
   | `[data-scale-in]` | scrubbed scale |
   | `[data-parallax]` | legacy alias of `data-drift`, still supported |

Every motion entry point early-returns on `prefersReducedMotion()`, and all GSAP work runs inside
`gsap.context()` scoped to a ref so it reverts on unmount. Keep both properties when adding
animation.

`Projects.tsx` runs a pinned horizontal scroll track via `gsap.matchMedia()` above 768px — the most
fragile piece of scroll logic in the repo. Verify it still pins after any ScrollTrigger change.

### Boot sequence

`App.tsx` renders `Preloader` until it calls `onDone`, which flips `ready` and passes it to `Hero`
to start the intro timeline. The preloader tracks the **actual hero image** loading and decoding
(with a 4s bail-out), so the counter is honest and the curtain never lifts on an unpainted hero.
Scroll is locked via both `body.overflow` and `setScrollLocked()` while it's up.

### Images

Optimised WebP in `public/images/` (~0.73 MB total), referenced as `/images/*.webp` from
`IMG` in `src/data.ts`. Lossless PNG masters are kept in `assets/source-images/` — outside
`public/`, so they are not shipped. Re-encode from there with `sharp` rather than re-downloading;
the original generated-image URLs will expire.

`index.html` preloads `hero.webp`. The hero URL is otherwise only discoverable after the JS bundle
parses, which delays the LCP element badly. Keep that preload in sync if the hero image changes.

## Dependencies

The runtime dependency list is deliberately minimal and was pruned down to exactly what is
imported. Keep it that way — if something is in `package.json`, it should be reachable from
`src/`.

```
deps: gsap, lenis, react, react-dom
dev:  @tailwindcss/vite, @types/react, @types/react-dom, @vitejs/plugin-react,
      sharp, tailwindcss, typescript, vite
```

- **This project animates with GSAP.** `framer-motion` was removed; don't reintroduce a second
  animation library. New motion belongs in the `src/lib/motion.ts` → `useReveals.ts` system.
- `sharp` is build-time only, for re-encoding `assets/source-images/*.png` to
  `public/images/*.webp`. It never reaches the browser.
- There is no router, no state library and no data layer, because the site is one static page
  rendered from `src/data.ts`. Adding any of them is a real architectural change — ask first.

## Gotchas

- `vite.config.js` sets `strictPort: true` on 3000 — the dev server fails rather than picking
  another port.
- Vite watches the whole project root, so editing a top-level file like `README.md` triggers a
  full page reload in dev. Harmless.
- `assets/source-images/` is tracked on purpose (see `.gitignore`); `graphify-out/` is ignored.
