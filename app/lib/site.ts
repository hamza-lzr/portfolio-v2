import type { Metadata, Viewport } from "next";
import { ogImage } from "./og";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** NEXT_PUBLIC_SITE_URL wins; otherwise Vercel's production domain; otherwise local dev. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

const title = "Hamza Lazaar — Software Engineer | Java, React & SQL";
const description =
  "Hamza Lazaar, software engineer in Casablanca. Java, React, Oracle SQL and capital markets software.";

/** Shared by both root layouts: English at /, and /[lang] for /fr and the case studies. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description:
      "Java and React projects, application modernization, and experience with financial applications and Oracle SQL.",
    url: siteUrl,
    siteName: "Hamza Lazaar",
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  robots: { index: true, follow: true },
};

export const siteViewport: Viewport = {
  themeColor: "#040506",
  colorScheme: "dark",
};
