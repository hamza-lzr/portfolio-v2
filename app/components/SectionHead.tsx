/** Numbered eyebrow with a hairline rule, then the section title. */
export function SectionHead({ index, eyebrow, title, id }: { index: number; eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-head-inner">
        <p className="eyebrow eyebrow--rule">
          <span className="eyebrow-index">{String(index).padStart(2, "0")}</span>
          {eyebrow}
        </p>
        <h2 id={id} className="section-title">{title}</h2>
      </div>
    </div>
  );
}
