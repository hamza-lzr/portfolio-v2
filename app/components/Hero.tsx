import { ArrowDown, Mail } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { CommandPalette } from "./CommandPalette";
import { HeroArt } from "./HeroArt";
import { ShortcutHint } from "./ShortcutHint";

export function Hero({ lang, content, altHref }: { lang: Language; content: PortfolioContent; altHref: string }) {
  const t = ui[lang];
  const [statement] = content.hero.statements;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroArt />
      <div className="shell hero-inner">
        <p className="eyebrow">{t.heroEyebrow}</p>
        <h1 id="hero-title">
          {statement.action} {statement.object}
          <span className="hero-title">{content.hero.title}</span>
        </h1>
        <p className="hero-summary">{content.hero.summary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            {content.hero.viewProjects}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href="#contact">
            <Mail size={15} aria-hidden="true" />
            {content.hero.getInTouch}
          </a>
        </div>
        <p className="meta-strip">
          {t.heroMeta.map(item => (
            <span key={item}>{item}</span>
          ))}
        </p>
        <div className="hero-palette">
          <ShortcutHint lang={lang} />
          <CommandPalette lang={lang} anchorBase="" altHref={altHref} variant="inline" />
        </div>
      </div>
    </section>
  );
}
