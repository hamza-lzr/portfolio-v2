import { ArrowUpRight } from "lucide-react";
import type { Language } from "../content";
import { publication, writingContent } from "../writing-content";
import { ui } from "../ui";
import { SectionHead } from "./SectionHead";

export function Writing({ lang }: { lang: Language }) {
  const content = writingContent[lang];
  const t = ui[lang].writing;
  // "13 min read" / "13 min de lecture": the number becomes the large figure, the rest its label.
  const [, minutes = "", minutesLabel = content.readingTime] = content.readingTime.match(/^(\d+)\s*(.*)$/) ?? [];
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <div className="shell">
        <SectionHead index={3} eyebrow={t.eyebrow} title={content.sectionTitle} id="writing-title" />
        <article className="card card--lg writing-card" aria-labelledby="publication-title" data-reveal>
          <span className="beam beam--coral" aria-hidden="true" />
          <div>
            <p className="eyebrow" style={{ color: "#c29a9a" }}>
              <span className="badge badge-coral">{t.badge}</span>
              {publication.publisher}
            </p>
            <h3 id="publication-title" lang={publication.language}>
              <a href={publication.url} hrefLang={publication.language} target="_blank" rel="noopener noreferrer">
                {publication.title}
              </a>
            </h3>
            <p className="summary">{content.summary}</p>
          </div>
          <div className="writing-side">
            <p className="writing-stat">
              <span className="writing-stat-value">{minutes}</span>
              <span className="writing-stat-label">{minutesLabel}</span>
            </p>
            <div>
              <p className="meta-strip" style={{ color: "#b08f8f" }}>
                <time dateTime={publication.date}>{content.dateLabel}</time>
                <span>{content.languageLabel}</span>
              </p>
              <a
                className="btn btn-primary"
                style={{ marginTop: 16 }}
                href={publication.url}
                hrefLang={publication.language}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.readLabel}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
