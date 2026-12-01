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

/**
 * Wide screens: copy on the left, the live palette on the right, so the work starts high on the page.
 * Tablets: one centered column. Phones: left-aligned, with a search field instead of the inline palette.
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
          <div className="hero-launcher enter" style={{ "--d": 4 } as React.CSSProperties}>
            <Horizon />
            <PaletteLauncher label={t.palette.placeholder} />
          </div>
        </div>
        <div className="hero-palette enter" style={{ "--d": 4 } as React.CSSProperties}>
          <Horizon />
          <ShortcutHint lang={lang} />
          <CommandPalette lang={lang} anchorBase="" altHref={altHref} variant="inline" demo />
        </div>
      </div>
      {/* Wide screens: one horizon under both columns instead of one behind the palette. */}
      <div className="hero-floor">
        <Horizon />
      </div>
    </section>
  );
}
