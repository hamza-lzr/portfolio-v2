import type { Language } from "../content";

const LANG_KEY = "portfolio_lang";

export function readSavedLanguage(): Language | null {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" || saved === "fr" ? saved : null;
  } catch {
    return null;
  }
}

export function rememberLanguage(lang: Language) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode); the URL still carries the language.
  }
}
