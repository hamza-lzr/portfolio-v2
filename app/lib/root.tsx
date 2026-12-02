import React from "react";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "../globals.css";

// Self-hosted through next/font so the file is preloaded and gets a size-matched fallback (no layout shift).
// The file carries Inter's optical-size axis (14–32): text from 32px up uses the Display cut, smaller text
// the regular text cut. The browser picks it from the font size (font-optical-sizing: auto).
const inter = localFont({
  src: "../fonts/InterVariable-opsz-latin.woff2",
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
