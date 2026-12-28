import type { Metadata, Viewport } from "next";
import { Caveat, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { LenisProvider } from "@/components/LenisProvider";
import "./globals.css";

const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Aayush Arya, full stack developer",
  description: "Portfolio of Aayush Arya, a full stack developer from Patna, India, building interactive and scalable web experiences.",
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
      <body><LenisProvider>{children}</LenisProvider></body>
    </html>
  );
}
