/** Public address, used for canonical, sitemap and social links. Set NEXT_PUBLIC_SITE_URL when a custom domain is added. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aayush-ink-portfolio.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Aayush Arya";
export const SITE_TITLE = "Aayush Arya | Full Stack Developer Portfolio";
export const SITE_DESCRIPTION =
  "Portfolio of Aayush Arya, a full stack developer from Patna, India. Interactive React and Next.js websites for festivals, conferences and student communities.";
