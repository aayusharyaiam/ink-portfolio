import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Aayush Arya", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="lost">
      <h1 className="write">This page was never written.</h1>
      <p>The link may be old, or it has a typo.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, so the pen starts from the top */}
      <a className="btn" href="/">Back to the portfolio</a>
    </main>
  );
}
