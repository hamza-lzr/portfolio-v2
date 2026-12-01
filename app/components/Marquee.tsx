import type { PortfolioContent } from "../content";

/** A slow ribbon of the stack between hairlines. The second copy makes the loop seamless. */
export function Marquee({ skills }: { skills: PortfolioContent["skills"] }) {
  const items = [...new Set(skills.categories.flatMap(category => category.skills))];
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label={skills.sectionTitle}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
