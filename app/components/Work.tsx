import { ArrowUpRight, Play } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { ui } from "../ui";
import { workPresentation } from "../work-presentation";
import { LogoTile } from "./icons";
import { ProjectDiagram } from "./ProjectDiagram";

export function Facts({ facts, className = "" }: { facts: { value: string; label: string; metric?: boolean }[]; className?: string }) {
  return (
    <dl className={`facts ${className}`}>
      {facts.map(fact => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd className={fact.metric ? "is-metric" : undefined}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Work({ lang, content }: { lang: Language; content: PortfolioContent["projects"] }) {
  const t = ui[lang].work;
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="projects-title" className="section-title">
              {content.sectionTitle}
            </h2>
          </div>
        </div>
        <div className="work-grid">
          {content.items.map(project => {
            const facts = workPresentation[lang][project.slug].facts;
            const caseStudy = project.links?.find(link => link.url.includes("/work/"));
            const demo = project.links?.find(link => link.url.startsWith("/demos"));
            const projectLinks = (
              <div className="project-links">
                {caseStudy && (
                  <a className="btn btn-primary btn-sm" href={caseStudy.url}>
                    {t.caseStudy}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {demo && (
                  <a className="text-link" href={demo.url}>
                    <Play size={14} aria-hidden="true" />
                    {demo.label}
                  </a>
                )}
              </div>
            );
            return (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className={`card card--lg project${project.featured ? " project--featured" : ""}`}
                aria-labelledby={`project-${project.slug}-title`}
                data-reveal
              >
                <div className="project-copy">
                  <div className="project-company">
                    {project.company && <LogoTile company={project.company} logo={project.companyLogo} />}
                    <span>
                      <strong>{project.company}</strong>
                      {project.client ? `${content.clientPrefix} ${project.client}` : project.featured ? content.featuredBadge : null}
                    </span>
                    {project.featured && (
                      <span className="badge" style={{ marginLeft: "auto" }}>
                        {content.featuredBadge}
                      </span>
                    )}
                  </div>
                  <h3 id={`project-${project.slug}-title`}>{project.name}</h3>
                  <p className="project-desc">{project.description}</p>
                  <ul className="badge-list" aria-label="Technologies">
                    {project.technologies.slice(0, project.featured ? 6 : 5).map(tech => (
                      <li key={tech} className="badge">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {project.featured && <Facts facts={facts} />}
                  {project.featured && projectLinks}
                </div>
                <ProjectDiagram project={project} />
                {!project.featured && <Facts facts={facts} />}
                {!project.featured && projectLinks}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
