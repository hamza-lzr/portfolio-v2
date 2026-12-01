"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Language } from "../content";
import { homePath } from "../lib/paths";
import { readSavedLanguage } from "../lib/language";

/** Same behavior as v1: honor ?lang= links, then a saved choice, then the browser language (English page only). */
export function LanguageRedirect({ lang }: { lang: Language }) {
  const router = useRouter();
  useEffect(() => {
    const linked = new URLSearchParams(window.location.search).get("lang");
    let target: Language = lang;
    if (linked === "en" || linked === "fr") target = linked;
    else if (lang === "en") target = readSavedLanguage() ?? (navigator.language.startsWith("fr") ? "fr" : "en");
    if (target !== lang || linked) router.replace(`${homePath(target)}${window.location.hash}`);
  }, [lang, router]);
  return null;
}
