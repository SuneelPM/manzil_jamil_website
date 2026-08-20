# Manzil Jamil Technical Services

Marketing site for **Manzil Jamil Technical Services LLC** — interior fit-out, villa renovation and
turnkey project management across Dubai and Abu Dhabi.

A single static page. No backend, no router, no data fetching.

## Stack

| | |
|---|---|
| Build | Vite 6 |
| UI | React 18 + TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/index.css`) |
| Motion | GSAP + ScrollTrigger, Lenis smooth scroll |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | dev server on port 3000 (fails if the port is taken) |
| `npm run build` | production build to `dist/` |
| `npm run typecheck` | `tsc --noEmit` — the only automated check in the project |

There is no test suite or linter. Run `npm run typecheck` before committing.

## Editing the site

**All copy, imagery and contact details live in [`src/data.ts`](src/data.ts)** — services, projects,
process steps, testimonials, stats, Instagram grid, marquee text and the `CONTACT` block. Components
import from it and own only layout and motion.

To change what the site says, edit `src/data.ts`. To change how it behaves, edit a component.

Page title, meta description and social preview are in [`index.html`](index.html). Colours and
fonts are the `@theme` tokens at the top of [`src/index.css`](src/index.css).

## Themes

The site ships dark and light themes, toggled from the nav. Dark is the default; the choice
persists in `localStorage`.

Light mode works by redefining what the colour tokens resolve to rather than by adding a second set
of styles, so **never hardcode a hex value in a component** — it won't flip, and it will break one
of the two themes. Content sitting on top of photography is pinned dark in both themes with
`data-theme="dark"`.

## Images

Optimised WebP lives in `public/images/` and is referenced as `/images/*.webp` from `IMG` in
`src/data.ts`. The lossless PNG masters are tracked in `assets/source-images/`, outside `public/`
so they are never shipped.

The masters are **not reproducible** — the URLs they came from will expire. To change encoding or
add sizes, re-encode from `assets/source-images/` with `sharp`; don't re-download.

`index.html` preloads the hero image. If the hero changes, update that preload too, or the largest
element on the page waits for the JS bundle before it starts downloading.

## Deploying

Static output — any host will do.

```bash
npm run build      # -> dist/
```

Point Vercel, Netlify or Cloudflare Pages at the repo with build command `npm run build` and output
directory `dist`. No environment variables are required.

## Working with Claude Code

[`CLAUDE.md`](CLAUDE.md) documents the architecture in more depth — the theming model, the motion
system and its two easy-to-hit landmines, and the boot sequence.
