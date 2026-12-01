import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { Horizon } from "./Horizon";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Footer({ lang, content }: { lang: Language; content: PortfolioContent }) {
  const t = ui[lang].footer;
  const { personalInfo } = content;
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <span className="brand">
            <span className="brand-mark" aria-hidden="true" />
            {personalInfo.name}
          </span>
          <p className="footer-role">{content.footer.role}</p>
        </div>
        <p className="meta-strip">
          <span>v2.0</span>
          <span>© {new Date().getFullYear()}</span>
          <span>{t.built}</span>
        </p>
        <div className="footer-links">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={16} /></a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={16} /></a>
          <a href="#top">{t.backToTop} ↑</a>
        </div>
      </div>
      <div className="footer-finale" aria-hidden="true">
        <Horizon variant="footer" />
        <svg className="wordmark" viewBox="0 0 1200 230" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="wordmark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="0.9" stopColor="#ffffff" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <text x="600" y="200" textAnchor="middle" textLength="1180" lengthAdjust="spacingAndGlyphs" fill="url(#wordmark-fill)">
            {personalInfo.name}
          </text>
        </svg>
      </div>
    </footer>
  );
}
