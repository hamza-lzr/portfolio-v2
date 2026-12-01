import type { Language } from "../content";

/** English lives at the site root; French at /fr. */
export const homePath = (lang: Language) => (lang === "fr" ? "/fr" : "/");
