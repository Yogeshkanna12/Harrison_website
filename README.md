# Harrison: Singapore Business Representation website

Single-page business website for Harrison: Networking as a Service and local business representation in Singapore.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · GSAP · three.js 0.180 · React Three Fiber 9 · Drei 10.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: fill in what you have
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | `next typegen` + `tsc --noEmit` |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript rules) |
| `npm run build` / `npm start` | Production build / serve |
| `npm run check` | typecheck + lint + build |
| `npm run generate:globe` | Regenerate `public/models/network-globe.glb` (dot-map globe from Natural Earth data via `world-atlas`; meshopt-compressed; takes about 2 minutes) |

## Content you need to supply

All business content lives in **`lib/site-config.ts`**. Fields left as `null` are deliberate placeholders. Nothing about Harrison has been invented. In development they show as dashed "Editable placeholder" hints. In production they are left out.

- **Portrait:** add the photo to `public/images/` (portrait orientation, about 4:5, at least 1200px tall) and set `portrait.src`, e.g. `'/images/harrison.jpg'`. Until then a monogram frame is shown.
- **About:** `about.background`, `about.languages`, `about.sectors`.
- **Media for MaskedHeading:** the "Harrison" and "Singapore" headings use a generated abstract gold texture (`public/textures/gold-silk.webp`). Replace them with authentic imagery if you have it.

## Project structure

```
app/                 layout, page, SEO routes (sitemap, robots, opengraph-image, icon), api/contact
sections/            Hero, About, Services, HowItWorks, Markets, Contact
components/
  reactbits/         Vendored React Bits: Plasma, GlowCursor, ModelViewer, MaskedHeading, RippleDistortion (+ LICENSE)
  effects/           Integration wrappers: WebGL detection, fallbacks, touch/reduced-motion gating, lazy loading
  portrait/          CSS-3D layered portrait frame (no WebGL)
  layout/ ui/ contact/ booking/
lib/                 site-config (content), contact validation, client capability hooks
scripts/             network-globe GLB generator
public/              models/, textures/, images/
```

## React Bits components

Vendored from https://github.com/DavidHDev/react-bits (TS + CSS variants; commit `6d8aba2`, RippleDistortion from `19594c3`). They are licensed under MIT + Commons Clause (see `components/reactbits/LICENSE.md`), which allows use inside a website but not reselling the components themselves. Local changes to the sources are limited to `pointer-events: none` in `Plasma.css`, and in `RippleDistortion.tsx` a video-texture option (`videoSrc`), an `onReady` callback and pausing while off-screen (listed in its header). Everything else is handled in `components/effects/`. Some React-Compiler-oriented lint rules are switched off for that folder only, with the reasons given in `eslint.config.mjs`.

`three` is pinned to **0.180.0**, the version React Bits targets. three ≥ 0.183 deprecates `THREE.Clock`, which React Three Fiber 9.8 still uses, so newer versions log a console warning.

## Hero video

The hero shows the Merlion at Marina Bay (`public/videos/`, posters in `public/images/merlion-hero-poster*.webp`), played as the texture of React Bits **RippleDistortion**, so the pointer ripples it like water, with the Plasma light screen-blended on top.

- **Source:** a 4 s, 1280×720 clip supplied for the client. It carries a small ✦ mark at the bottom right, which looks like an AI-generation watermark; it is left as supplied. Confirm the client is happy to use it.
- **Processing (ffmpeg):** the last 24 frames cross-fade into the first 24 for a seamless 3 s loop; sepia-gold grade to the Obsidian + Warm Gold palette; audio removed. `merlion-hero-1280.mp4` (16:9) is for landscape screens and `merlion-hero-portrait.mp4` (a 406×720 crop centred on the Merlion) for portrait screens.
- **Behaviour:** the poster paints first; the video only plays with WebGL (plain `<video>` without it), never with reduced motion or data-saver, and pauses while off-screen.

## Contact form

`POST /api/contact` validates on the server (same rules as the client), uses a honeypot field, a minimum fill time and a best-effort per-IP rate limit, escapes HTML, and sends through the **Resend** HTTP API. It only reports success when Resend accepts the message. If `RESEND_API_KEY`, `CONTACT_TO_EMAIL` or `CONTACT_FROM_EMAIL` is missing, visitors are told their message was **not** sent.

For strict rate limiting across serverless instances, replace the in-memory limiter with a shared store (e.g. Upstash Redis).

## Consultation booking

Set `NEXT_PUBLIC_BOOKING_URL` to an external scheduling page to show a "Schedule a call" button. To embed a calendar later, replace `components/booking/BookingLink.tsx`. The site never shows invented availability.

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project →** import the repo (framework preset: Next.js; defaults are correct).
3. Add the environment variables from `.env.example` (at least `NEXT_PUBLIC_SITE_URL`, plus the three contact-form keys to enable enquiries).
4. Deploy, then add your custom domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match.
5. In Resend, verify your sending domain so `CONTACT_FROM_EMAIL` is accepted.
