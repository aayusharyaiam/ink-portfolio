# The Ink Portfolio

Aayush Arya’s one-page portfolio, written by a fountain pen that keeps writing as you scroll. The project is in progress.

Built with Next.js 16 App Router and static export, React 19, TypeScript, GSAP, and Lenis. Playwright is configured for end-to-end tests against the static export.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Build and preview

Build the static site into `out/`, then serve it locally on port `4173`:

```bash
npm run build
npm run preview
```

## Checks

```bash
npm run lint
npm run typecheck
```

End-to-end tests use the static export. Build first, then run:

```bash
npm run build
npm run test:e2e
```
