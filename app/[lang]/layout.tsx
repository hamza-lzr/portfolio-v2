import React from "react";
import type { Language } from "../content";
import { RootShell } from "../lib/root";
import { siteMetadata, siteViewport } from "../lib/site";

export const metadata = siteMetadata;
export const viewport = siteViewport;

const languages: Language[] = ["en", "fr"];

export function generateStaticParams() {
  return languages.map(lang => ({ lang }));
}

export const dynamicParams = false;

// Root layout for /fr and the case studies, so <html lang> matches the page's language.
export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <RootShell lang={lang === "fr" ? "fr" : "en"}>{children}</RootShell>;
}
