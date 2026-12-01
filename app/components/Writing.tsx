import { ArrowUpRight } from "lucide-react";
import type { Language } from "../content";
import { publication, writingContent } from "../writing-content";
import { ui } from "../ui";

export function Writing({ lang }: { lang: Language }) {
  const content = writingContent[lang];
  const t = ui[lang].writing;
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="writing-title" className="section-title">{content.sectionTitle}</h2>
          </div>
        </div>
        <article className="card card--lg writing-card" aria-labelledby="publication-title" data-reveal>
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
            <p className="writing-quote" aria-hidden="true">
              <span className="prompt">$</span> docker compose up<br />
              <span className="prompt">$</span> grep -r &quot;calcul&quot; legacy/<br />
              <span className="prompt">&gt;</span> {lang === "fr" ? "comprendre avant de générer" : "understand before generating"}
            </p>
            <div>
              <p className="meta-strip" style={{ color: "#b08f8f" }}>
                <time dateTime={publication.date}>{content.dateLabel}</time>
                <span>{content.readingTime}</span>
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
