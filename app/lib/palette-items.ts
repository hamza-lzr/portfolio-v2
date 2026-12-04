import type { ComponentType } from "react";
import {
  AppWindow,
  BookOpen,
  Briefcase,
  Copy,
  FileDown,
  FolderGit2,
  IdCard,
  PanelsTopLeft,
  RefreshCw,
  Languages,
  Layers,
  Mail,
  PenLine,
  User,
} from "lucide-react";
import { contentEn, contentFr, type Language } from "../content";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { publication } from "../writing-content";
import { cvFiles, ui } from "../ui";

export type PaletteGroup = "work" | "sections" | "actions" | "links";
export type PaletteKind = "section" | "study" | "action" | "link" | "download";

export interface PaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  group: PaletteGroup;
  kind: PaletteKind;
  icon: ComponentType<{ size?: number }> | { img: string };
  keywords?: string;
  href?: string;
  hrefLang?: string;
  external?: boolean;
  download?: boolean;
  action?: "copy-email";
  /** Set on the language switch so the choice is remembered. */
  setsLang?: Language;
}

const studyIcons: Record<string, ComponentType<{ size?: number }>> = {
  "hr-migration": RefreshCw,
  "airport-badges": IdCard,
  ralydev: PanelsTopLeft,
};

export const groupOrder: PaletteGroup[] = ["work", "sections", "actions", "links"];

/** Everything the command menu can do, in one language. */
export function buildPaletteItems(lang: Language, { anchorBase, altHref }: { anchorBase: string; altHref: string }) {
  const t = ui[lang];
  const p = t.palette;
  const content = lang === "fr" ? contentFr : contentEn;
  const other: Language = lang === "fr" ? "en" : "fr";

  const studies: PaletteItem[] = content.projects.items.map(project => ({
    id: `study-${project.slug}`,
    title: project.name,
    subtitle: project.company,
    group: "work",
    kind: "study",
    icon: studyIcons[project.slug] ?? FolderGit2,
    keywords: `${project.client ?? ""} ${project.technologies.join(" ")} ${project.slug.replace("-", " ")}`,
    href: `/${lang}/work/${project.slug}`,
  }));

  const sections: PaletteItem[] = [
    { id: "sec-work", title: t.nav.work, subtitle: content.projects.sectionTitle, icon: FolderGit2, href: "#projects", keywords: "projects work projets" },
    { id: "sec-experience", title: t.nav.experience, subtitle: content.experience.sectionTitle, icon: Briefcase, href: "#experience", keywords: "experience jobs internships stages" },
    { id: "sec-writing", title: t.nav.writing, subtitle: publication.publisher, icon: PenLine, href: "#writing", keywords: "writing article blog publication" },
    { id: "sec-about", title: t.nav.about, subtitle: content.about.education.school, icon: User, href: "#about", keywords: "about education stack skills compétences" },
    { id: "sec-contact", title: t.nav.contact, subtitle: content.personalInfo.email, icon: Mail, href: "#contact", keywords: "contact email hire" },
  ].map(item => ({ ...item, href: `${anchorBase}${item.href}`, group: "sections" as const, kind: "section" as const }));

  const actions: PaletteItem[] = [
    { id: "act-copy-email", title: p.copyEmail, subtitle: content.personalInfo.email, group: "actions", kind: "action", icon: Copy, action: "copy-email", keywords: "email mail clipboard copy" },
    { id: "act-email", title: p.emailMe, subtitle: content.personalInfo.email, group: "actions", kind: "action", icon: Mail, href: `mailto:${content.personalInfo.email}`, keywords: "email mail contact" },
    { id: "act-cv-java", title: p.cvJava, subtitle: "PDF", group: "actions", kind: "download", icon: FileDown, href: cvFiles[lang].java, download: true, keywords: "cv resume java spring react download pdf" },
    { id: "act-cv-consulting", title: p.cvConsulting, subtitle: "PDF", group: "actions", kind: "download", icon: FileDown, href: cvFiles[lang].consulting, download: true, keywords: "cv resume consulting conseil download pdf" },
    { id: "act-demo", title: p.demo, subtitle: "Royal Air Maroc", group: "actions", kind: "action", icon: AppWindow, href: `/demos/badges/demo.html?lang=${lang}#/admin/requests`, keywords: "badge demo live airport ram" },
    { id: "act-lang", title: p.language, subtitle: other.toUpperCase(), group: "actions", kind: "action", icon: Languages, href: altHref, setsLang: other, keywords: "language langue english français french anglais" },
  ];

  const links: PaletteItem[] = [
    { id: "link-github", title: p.github, subtitle: "hamza-lzr", group: "links", kind: "link", icon: GithubIcon, href: content.personalInfo.github, external: true, keywords: "github code source" },
    { id: "link-linkedin", title: p.linkedin, subtitle: "hamza-lazaar1", group: "links", kind: "link", icon: LinkedinIcon, href: content.personalInfo.linkedin, external: true, keywords: "linkedin profile" },
    { id: "link-article", title: p.article, subtitle: publication.publisher, group: "links", kind: "link", icon: BookOpen, href: publication.url, hrefLang: publication.language, external: true, keywords: "article ai ia writing void blog" },
    { id: "link-stack", title: content.skills.sectionTitle, subtitle: content.skills.categories.map(c => c.category).join(" · "), group: "links", kind: "section", icon: Layers, href: `${anchorBase}#stack`, keywords: "stack skills tools java react sql" },
  ];

  return [...studies, ...sections, ...actions, ...links];
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/** Every word of the query must appear somewhere in the item; title hits rank first. */
export function filterItems(items: PaletteItem[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return items;
  return items
    .map(item => {
      const title = normalize(item.title);
      const haystack = `${title} ${normalize(item.subtitle ?? "")} ${normalize(item.keywords ?? "")}`;
      if (!words.every(word => haystack.includes(word))) return null;
      const score = words.reduce((sum, word) => sum + (title.startsWith(word) ? 3 : title.includes(word) ? 2 : 0), 0);
      return { item, score };
    })
    .filter((entry): entry is { item: PaletteItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item);
}
