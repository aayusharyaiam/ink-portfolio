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
        {/* Satoshi is a Fontshare font, so next/font/google can't serve it. */}
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" precedence="default" />
      </head>
      <body><LenisProvider>{children}</LenisProvider></body>
    </html>
  );
}
