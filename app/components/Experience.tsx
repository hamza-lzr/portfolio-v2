import { ChevronRight } from "lucide-react";
import type { ExperienceItem, Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { LogoTile, type CompanyLogo } from "./icons";
import { SectionHead } from "./SectionHead";

const logoFor: Record<string, CompanyLogo | undefined> = {
  "VOID Agency": "void",
  "Royal Air Maroc": "royal-air-maroc",
  "Ralydev Technology": "ralydev",
};

function RoleRow({ item, current, nowLabel, expandable }: { item: ExperienceItem; current: boolean; nowLabel: string; expandable: boolean }) {
  const logo = logoFor[item.company];
  return (
    <>
      <LogoTile company={item.company} logo={logo} />
      <span className="role-main">
        <h3>
          {item.role}
          {current && <span className="badge">{nowLabel}</span>}
        </h3>
        <p>
          <span className="role-company">{item.company}</span> · {item.location}
        </p>
        <p className="role-dates-inline">{item.dates}</p>
      </span>
      <span className="role-side">
        <span className="role-dates">{item.dates}</span>
        <span className={`role-chevron${expandable ? "" : " role-chevron--empty"}`} aria-hidden="true">
          <ChevronRight size={16} />
        </span>
      </span>
    </>
  );
}

export function Experience({ lang, content, nowLabel }: { lang: Language; content: PortfolioContent["experience"]; nowLabel: string }) {
  const t = ui[lang].experience;
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHead index={2} eyebrow={t.eyebrow} title={content.sectionTitle} id="experience-title" />
        <ol className="card card--lg timeline" data-reveal>
          {content.items.map((item, index) => {
            const expandable = item.achievements.length > 0;
            const current = index === 0;
            return (
              <li key={`${item.company}-${item.dates}`}>
                {index > 0 && <div className="role-divider" aria-hidden="true" />}
                {expandable ? (
                  <details className="role" open={index === 1}>
                    <summary className="role-row">
                      <RoleRow item={item} current={current} nowLabel={nowLabel} expandable />
                    </summary>
                    <div className="role-body">
                      <div>
                        <p style={{ color: "var(--color-mist)", marginBottom: 16 }}>{item.headline}</p>
                        <ul className="role-points">
                          {item.achievements.map(point => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                      <ul className="badge-list" aria-label="Technologies" style={{ alignContent: "flex-start" }}>
                        {item.technologies.slice(0, 3).map(tech => (
                          <li key={tech} className="badge">{tech}</li>
                        ))}
                        {item.technologies.length > 3 && (
                          <li className="badge badge--more" title={item.technologies.slice(3).join(", ")}>
                            {ui[lang].moreTech(item.technologies.length - 3)}
                          </li>
                        )}
                      </ul>
                    </div>
                  </details>
                ) : (
                  <div className="role">
                    <div className="role-row">
                      <RoleRow item={item} current={current} nowLabel={nowLabel} expandable={false} />
                    </div>
                    <p className="role-body" style={{ display: "block", paddingTop: 0, paddingBottom: 16, color: "var(--color-ash)", fontSize: 15 }}>
                      {item.headline}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
