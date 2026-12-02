import type React from "react";
import { ArrowDown, Mail } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { CommandPalette } from "./CommandPalette";
import { HeroArt } from "./HeroArt";
import { HeroParallax } from "./HeroParallax";
import { Horizon } from "./Horizon";
import { PaletteLauncher } from "./PaletteLauncher";

/**
 * Design file hero: a full-screen, centered headline with two neutral buttons and a mono meta line,
 * then the live command palette rising over the horizon at the fold (the App Window Mockup).
 * Phones: left-aligned, with a search field instead of the inline palette.
 */
export function Hero({ lang, content, altHref }: { lang: Language; content: PortfolioContent; altHref: string }) {
  const t = ui[lang];
  const [statement] = content.hero.statements;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroArt />
      <HeroParallax />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="status-pill enter">
            <span className="status-dot" aria-hidden="true" />
            <span className="status-label">{content.contact.availabilityLabel}</span>
            <span className="status-text">{content.personalInfo.availability}</span>
          </p>
          <h1 id="hero-title" className="enter enter--solid" style={{ "--d": 1 } as React.CSSProperties}>
            <span className="hero-name">
              {statement.action} {statement.object}
            </span>
            <span className="hero-title">{content.hero.title}</span>
          </h1>
          <p className="hero-summary enter" style={{ "--d": 2 } as React.CSSProperties}>{content.hero.summary}</p>
          <div className="hero-actions enter" style={{ "--d": 3 } as React.CSSProperties}>
            <a className="btn btn-primary" href="#projects">
              {content.hero.viewProjects}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className="btn btn-primary" href="#contact">
              <Mail size={15} aria-hidden="true" />
              {content.hero.getInTouch}
            </a>
          </div>
          <p className="meta-strip hero-meta enter" style={{ "--d": 4 } as React.CSSProperties}>
            <span>{content.personalInfo.location}</span>
            {t.heroMeta.map(item => (
              <span key={item}>{item}</span>
            ))}
          </p>
          <div className="hero-launcher enter" style={{ "--d": 5 } as React.CSSProperties}>
            <Horizon />
            <PaletteLauncher label={t.palette.placeholder} />
          </div>
        </div>
        <div className="hero-palette enter" style={{ "--d": 5 } as React.CSSProperties}>
          <Horizon />
          <CommandPalette lang={lang} anchorBase="" altHref={altHref} variant="inline" demo />
        </div>
      </div>
    </section>
  );
}
