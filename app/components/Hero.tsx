import type React from "react";
import { ArrowDown, Mail } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { CommandPalette } from "./CommandPalette";
import { HeroArt } from "./HeroArt";
import { HeroParallax } from "./HeroParallax";
import { Horizon } from "./Horizon";
import { PaletteLauncher } from "./PaletteLauncher";
import { ShortcutHint } from "./ShortcutHint";

export function Hero({ lang, content, altHref }: { lang: Language; content: PortfolioContent; altHref: string }) {
  const t = ui[lang];
  const [statement] = content.hero.statements;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroArt />
      <HeroParallax />
      <div className="shell hero-inner">
        <p className="eyebrow enter">{t.heroEyebrow}</p>
        <h1 id="hero-title" className="enter enter--solid" style={{ "--d": 1 } as React.CSSProperties}>
          {statement.action} {statement.object}
          <span className="hero-title">{content.hero.title}</span>
        </h1>
        <p className="hero-summary enter" style={{ "--d": 2 } as React.CSSProperties}>{content.hero.summary}</p>
        <div className="hero-actions enter" style={{ "--d": 3 } as React.CSSProperties}>
          <a className="btn btn-primary" href="#projects">
            {content.hero.viewProjects}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href="#contact">
            <Mail size={15} aria-hidden="true" />
            {content.hero.getInTouch}
          </a>
        </div>
        <p className="meta-strip enter" style={{ "--d": 4 } as React.CSSProperties}>
          {t.heroMeta.map(item => (
            <span key={item}>{item}</span>
          ))}
        </p>
        <div className="hero-launcher enter" style={{ "--d": 4 } as React.CSSProperties}>
          <Horizon />
          <PaletteLauncher label={t.palette.placeholder} />
        </div>
        <div className="hero-palette enter" style={{ "--d": 5 } as React.CSSProperties}>
          <Horizon />
          <ShortcutHint lang={lang} />
          <CommandPalette lang={lang} anchorBase="" altHref={altHref} variant="inline" demo />
        </div>
      </div>
    </section>
  );
}
