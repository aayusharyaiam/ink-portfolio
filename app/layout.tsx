import type { Metadata, Viewport } from "next";
import { Caveat, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { LenisProvider } from "@/components/LenisProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: ["Aayush Arya", "full stack developer", "React developer", "Next.js developer", "web developer Patna", "BIT Mesra", "developer portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", firstName: "Aayush", lastName: "Arya", url: "/", siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, creator: "@aayusharya_i_am" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};
export const viewport: Viewport = { themeColor: "#f6f2e9" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${hand.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Hides unwritten text before first paint. Without JavaScript the class is missing and everything shows. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Body text. The font files are declared in globals.css. */}
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="https://cdn.fontshare.com/wf/TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2" />
      </head>
      <body>
        <JsonLd />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
