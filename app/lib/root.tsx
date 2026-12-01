import React from "react";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/inter";
import "../globals.css";

/** The <html> shell shared by the English and French root layouts. */
export function RootShell({ lang, children }: { lang: "en" | "fr"; children: React.ReactNode }) {
  return (
    <html lang={lang} className={GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
