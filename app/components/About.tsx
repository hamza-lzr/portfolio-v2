import type React from "react";
import { Database, GraduationCap, Languages, LayoutPanelLeft, Server } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";

const stackIcons = [Server, LayoutPanelLeft, Database];

export function About({ lang, content }: { lang: Language; content: PortfolioContent }) {
  const t = ui[lang].about;
  const { about, skills } = content;
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-grid">
          <div data-reveal>
            <p className="eyebrow eyebrow--rule">
              <span className="eyebrow-index">04</span>
              {t.eyebrow}
            </p>
            <h2 id="about-title" className="section-title">{about.sectionTitle}</h2>
            <p className="about-bio">{about.leadBio}</p>
            <ul className="badge-list" style={{ marginTop: 24 }} aria-label={about.eyebrow}>
              {about.focusTags.map(tag => (
                <li key={tag} className="badge">{tag}</li>
              ))}
            </ul>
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
        <div className="stack-grid">
          {skills.categories.map((category, index) => {
            const Icon = stackIcons[index] ?? Server;
            return (
              <article key={category.category} className="card stack-card" data-reveal style={{ "--i": index } as React.CSSProperties}>
                <span className="icon-circle icon-circle--lg" aria-hidden="true"><Icon size={22} /></span>
                <h4>{category.category}</h4>
                {category.description && <p>{category.description}</p>}
                <ul className="badge-list">
                  {category.skills.map(skill => (
                    <li key={skill} className="badge">{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
