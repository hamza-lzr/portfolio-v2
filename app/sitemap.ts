import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";
import { studySlugs } from "./work-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = studySlugs.flatMap(slug =>
    (["en", "fr"] as const).map(lang => ({
      url: `${siteUrl}/${lang}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: { en: `${siteUrl}/en/work/${slug}`, fr: `${siteUrl}/fr/work/${slug}` },
      },
    })),
  );

  const homeAlternates = { languages: { en: siteUrl, fr: `${siteUrl}/fr` } };
  const home = [
    { url: siteUrl, changeFrequency: "monthly" as const, priority: 1, alternates: homeAlternates },
    { url: `${siteUrl}/fr`, changeFrequency: "monthly" as const, priority: 1, alternates: homeAlternates },
  ];

  return [...home, ...caseStudies];
}
