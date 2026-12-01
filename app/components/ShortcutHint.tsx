"use client";

import { Command } from "lucide-react";
import type { Language } from "../content";
import { useIsApple } from "../lib/platform";

const copy = {
  en: { before: "This page is a command menu. Press", after: "anywhere to open it." },
  fr: { before: "Ce site se pilote au clavier. Appuyez sur", after: "pour ouvrir le menu." },
};

export function ShortcutHint({ lang }: { lang: Language }) {
  const isApple = useIsApple();
  const t = copy[lang];
  return (
    <p className="hero-palette-hint">
      {t.before}
      <span className="kbd">{isApple ? <Command size={11} aria-label="Command" /> : "Ctrl"}</span>
      <span className="kbd">K</span>
      {t.after}
    </p>
  );
}
