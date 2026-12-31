# Xtian Interiors and Architects Clone

A Next.js recreation of the Xtian Interiors and Architects (xtianarchitects.com) commercial
interior design studio site, built from a screen recording. Stack: **Next.js
16 (App Router, Turbopack) + TypeScript + Tailwind CSS v4 + GSAP
(ScrollTrigger, Draggable, InertiaPlugin) + React Three Fiber**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

> Note: this sandbox's network blocks `fonts.googleapis.com` and image CDNs,
> so the build here was verified with fonts/images temporarily stubbed. On
> your machine, with normal internet access, `npm run build` will fetch the
> Fraunces/Inter fonts and Unsplash images correctly. Nothing needs to change.

## What's implemented

- **Floating pill nav** — fixed bottom-center nav with a small interactive
  3D "clover" mark (React Three Fiber, spins/scales on hover), a Menu toggle
  that opens a full-screen overlay, and a "Start a Project" CTA.
- **Hero** — full-bleed image with a staggered serif headline reveal
  (GSAP), italic-underlined keywords, matching the recording.
- **About** — scroll-revealed heading/copy with a parallax image.
- **Featured Projects** — pinned section (ScrollTrigger `pin`) with two
  marquee rows of project names scrolling in opposite directions over a
  background image that cross-fades as you scroll through the pin.
- **Process** — a draggable horizontal card carousel (GSAP Draggable +
  InertiaPlugin) with a floating "Drag" pill, numbered steps 01–09.
- **Client logos** — a logo grid that cycles through different client sets
  on an interval, plus a testimonial quote.
- **Showcase** — full-bleed parallax image band.
- **Insights** — blog card grid with scroll-in stagger.
- **Footer** — CTA, nav columns, three office addresses, and a scroll-tied
  parallax reveal where a Singapore skyline photo fades in and is replaced
  by a Hong Kong skyline as you scroll through the footer.

## On the React Three Fiber usage

The source recording doesn't contain any actual WebGL/3D content — it's a
DOM + GSAP site. Rather than force R3F in artificially, it's used for one
small, genuine flourish: the rotating "clover" mark in the floating nav.
Everything else (marquee, pinning, parallax, drag carousel, crossfades) is
handled with GSAP/ScrollTrigger, which is the right tool for this kind of
editorial scroll site.

## Content & images

All copy in `src/lib/data.ts` was transcribed from the screen recording.
Images are placeholder Unsplash photos (commercial interiors/skylines) —
swap the URLs in `src/lib/data.ts` for the real project photography when
you have it. `next.config.ts` is already configured to allow
`images.unsplash.com`; add your own image host(s) there if you switch.

## Structure

```
src/
  app/
    layout.tsx        — fonts (Fraunces serif + Inter), global metadata
    page.tsx           — assembles all sections
    globals.css        — Tailwind v4 theme tokens, color vars
  components/
    FloatingNav.tsx      — fixed pill nav + fullscreen menu overlay
    three/CloverMark.tsx — R3F rotating logo mark
    Hero.tsx
    About.tsx
    FeaturedProjects.tsx
    Process.tsx
    ClientLogos.tsx
    Showcase.tsx
    Insights.tsx
    Footer.tsx
  lib/
    data.ts    — all copy/content/image URLs
    gsap.ts    — GSAP + plugin registration (client-only)
```

## Customizing

- **Colors**: edit the `--color-*` tokens in `src/app/globals.css`.
- **Fonts**: swap `Fraunces`/`Inter` in `src/app/layout.tsx` for other
  Google Fonts, or use `next/font/local` for a licensed typeface closer to
  the original.
- **Content**: everything text-based lives in `src/lib/data.ts`.
