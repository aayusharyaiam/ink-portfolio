# The Ink Portfolio

Aayush Arya's one-page portfolio, written by a fountain pen that keeps writing as you scroll and rewinds when you scroll back.

Built with Next.js 16 (App Router, static export), React 19, TypeScript, GSAP, Lenis and Playwright. The page includes About, Process, Work and Contact sections, an interactive hero doodle area, and an ink bottle that changes the pen’s ink colour.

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

All text, links and projects are in `data/portfolio.ts`. To swap a project, put a 960 × 600 WebP image in `public/work/` and edit its entry in `WORK`. Setting `demo: true` adds a small DEMO tag.

## Structure

- `app/`: layout, page, global styles and icon
- `components/sections/`: the server-rendered portfolio sections
- `components/ui/`: the pen, bottle and seal drawings, and `Write`, which splits text into characters for the pen
- `components/InkPen.tsx`: client entry point for the ink layer and pen
- `components/LenisProvider.tsx`: smooth scrolling on GSAP’s ticker
- `lib/ink/engine.ts`: ink colour, pen, intro, dipping, doodles and frame loop
- `lib/ink/route.ts`: measures the page and plans what the pen draws on scroll
- `lib/ink/word.ts`: the handwritten “portfolio” wordmark

To use a photo pen, replace `FountainPen` and update `PEN` in `lib/ink/engine.ts`. Visitors with reduced motion get the finished page without the animated pen.
