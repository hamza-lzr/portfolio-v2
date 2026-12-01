import React from "react";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "../globals.css";

// Self-hosted through next/font so the file is preloaded and gets a size-matched fallback (no layout shift).
const inter = localFont({
  src: "../fonts/InterVariable-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-loaded",
});

/** The <html> shell shared by the English and French root layouts. */
export function RootShell({ lang, children }: { lang: "en" | "fr"; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
