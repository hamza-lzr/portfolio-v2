import { FileDown } from "lucide-react";
import type { Language, PortfolioContent } from "../content";
import { cvFiles, ui } from "../ui";
import { CopyButton } from "./CopyButton";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Contact({ lang, content, className = "" }: { lang: Language; content: PortfolioContent; className?: string }) {
  const t = ui[lang].contact;
  const { contact, personalInfo } = content;
  return (
    <section className={`contact ${className}`} id="contact" aria-labelledby="contact-title">
      <div className="shell" data-reveal>
        <p className="eyebrow">
          <span className="eyebrow-index">05</span>
          {t.eyebrow}
        </p>
        <h2 id="contact-title">{contact.title}</h2>
        <p className="lead">{contact.description}</p>
        <div className="email-field">
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <CopyButton value={personalInfo.email} label={t.copy} copiedLabel={t.copied} />
        </div>
        <nav className="contact-actions" aria-label={contact.resumesTitle}>
          <a className="btn btn-primary" href={cvFiles.java} download>
            <FileDown size={15} aria-hidden="true" />
            <span className="cv-tag">{t.cv}</span>
            {contact.resumeJava}
          </a>
          <a className="btn btn-ghost" href={cvFiles.consulting} download>
            <FileDown size={15} aria-hidden="true" />
            <span className="cv-tag">{t.cv}</span>
            {contact.resumeConsulting}
          </a>
        </nav>
        <div className="contact-actions">
          <a className="btn btn-ghost btn-sm" href={personalInfo.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={14} />
            {contact.githubLabel}
          </a>
          <a className="btn btn-ghost btn-sm" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon size={14} />
            {contact.linkedinLabel}
          </a>
        </div>
        <p className="meta-strip">
          <span>{t.resumesFormat}</span>
          <span>{personalInfo.location}</span>
          <span>{personalInfo.availability}</span>
        </p>
      </div>
    </section>
  );
}
