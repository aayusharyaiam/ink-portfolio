# The Ink Portfolio

Aayush Arya’s one-page portfolio, written by a fountain pen that keeps writing as you scroll and rewinds when you scroll back.

Built with Next.js 16 (App Router, static export), React 19, TypeScript, GSAP, Lenis and Playwright. The page includes About, Process, Work, Experience and Contact sections, an interactive hero doodle area, and an ink bottle that changes the pen’s ink colour. It also has a reading progress bar that follows the current ink colour, a custom not found page, and links to support the portfolio through Ko-fi or Buy Me a Coffee.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serves out/ on http://localhost:4173
npm run lint && npm run typecheck
npm run test:e2e   # needs a build first, and Chrome installed
```

The build downloads Caveat and Instrument Serif from Google Fonts. Satoshi loads from Fontshare in the browser.

## Edit the content

All text, links, projects, experience entries and wins are in `data/portfolio.ts`. To swap a project, put a 960 × 600 WebP image in `public/work/` and edit its entry in `WORK`. Setting `demo: true` adds a small DEMO tag.

The Experience section also links to the resume PDF at `public/Aayush-Arya-Resume.pdf` and to case studies at `https://work.aayusharya.tech`.

## Site metadata and icons

The site defines its title, description, canonical URL, social metadata, and structured data in `app/layout.tsx`, `lib/site.ts`, and `components/JsonLd.tsx`. `SITE_URL` in `lib/site.ts` holds the portfolio address (`https://aayush-ink-portfolio.vercel.app`), which the sitemap and robots file also use. `MAIN_SITE` holds Aayush Arya’s main website address (`https://aayusharya.tech`) for the person identity in structured data.

Static manifest, sitemap, and robots metadata come from `app/manifest.ts`, `app/sitemap.ts`, and `app/robots.ts`. Icons include the app icon, favicon, and install icons in `app/` and `public/`. The Open Graph image is in `app/opengraph-image.jpg`.

## Structure

- `app/`: layout, page, global styles, icons, manifest, sitemap, robots, not found page, and Open Graph image
- `components/sections/`: the server-rendered portfolio sections, including Experience
- `components/ui/`: the pen, bottle and seal drawings, support icons, and `Write`, which splits text into characters for the pen
- `components/InkPen.tsx`: client entry point for the ink layer and pen
- `components/ScrollProgress.tsx`: reading progress bar that uses the current ink colour
- `components/JsonLd.tsx`: structured data for the profile and selected work
- `components/LenisProvider.tsx`: smooth scrolling on GSAP’s ticker
- `lib/ink/engine.ts`: ink colour, pen, intro, dipping, doodles, frame loop and route re-planning when page height changes
- `lib/ink/route.ts`: measures the page and plans what the pen draws on scroll
- `lib/ink/word.ts`: the handwritten “portfolio” wordmark
- `lib/site.ts`: shared site name, description, portfolio URL, and main website URL

To use a photo pen, replace `FountainPen` and update `PEN` in `lib/ink/engine.ts`. Visitors with reduced motion get the finished page without the animated pen.
