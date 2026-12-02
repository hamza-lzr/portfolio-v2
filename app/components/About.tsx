import type React from "react";
import { Boxes, GraduationCap, Languages } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { isSimpleIcon, toolMeta } from "../stack-meta";

function ToolIcon({ name }: { name: string }) {
  const icon = toolMeta[name]?.icon ?? Boxes;
  if (isSimpleIcon(icon)) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = icon;
  return <Icon size={20} aria-hidden="true" />;
}

export function About({ lang, content }: { lang: Language; content: PortfolioContent }) {
  const t = ui[lang].about;
  const { about, skills } = content;
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-grid">
          <div data-reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="about-title" className="section-title">{about.sectionTitle}</h2>
            <p className="about-bio">{about.leadBio}</p>
          </div>
          <div className="about-facts" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="card about-fact">
              <span className="icon-circle" aria-hidden="true"><GraduationCap size={20} /></span>
              <div>
                <p className="eyebrow">{about.education.label}</p>
                <strong>{about.education.degree}</strong>
                <span>{about.education.field} · {about.education.school}</span>
                <span className="mono" style={{ fontSize: 12, marginTop: 6, color: "var(--color-smoke)" }}>{about.education.graduation}</span>
              </div>
            </div>
            <div className="card about-fact">
              <span className="icon-circle" aria-hidden="true"><Languages size={20} /></span>
              <div>
                <p className="eyebrow">{about.languages.label}</p>
                <strong>{about.languages.value}</strong>
              </div>
            </div>
          </div>
        </div>

        <h3 id="stack" className="stack-title" data-reveal>{skills.sectionTitle}</h3>
        <div className="stack-groups">
          {skills.categories.map((category, index) => (
            <div
              key={category.category}
              className="stack-group"
              role="group"
              aria-labelledby={`stack-${index}`}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <div className="stack-group-head">
                <h4 id={`stack-${index}`}>{category.category}</h4>
                {category.description && <p>{category.description}</p>}
              </div>
              <ul className="tool-grid">
                {category.skills.map(skill => (
                  <li key={skill} className="tool-tile">
                    <span className="tool-icon" aria-hidden="true">
                      <ToolIcon name={skill} />
                    </span>
                    <span className="tool-text">
                      <span className="tool-name">{skill}</span>
                      {toolMeta[skill] && <span className="tool-role">{toolMeta[skill].role[lang]}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
