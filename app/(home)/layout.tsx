import React from "react";
import { RootShell } from "../lib/root";
import { siteMetadata, siteViewport } from "../lib/site";

export const metadata = siteMetadata;
export const viewport = siteViewport;

// Root layout for the English homepage at /.
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
