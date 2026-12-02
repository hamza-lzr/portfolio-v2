/** Eyebrow label, then the section title (design spec: 11px uppercase eyebrow, 56px/400 heading). */
export function SectionHead({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-head-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-title">{title}</h2>
      </div>
    </div>
  );
}
