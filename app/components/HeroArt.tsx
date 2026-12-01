/** Atmospheric backdrop: a blue radial wash crossed by blurred coral light bars. */
export function HeroArt({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`hero-art${compact ? " hero-art--compact" : ""}`} aria-hidden="true">
      <div className="hero-grid-lines" />
      <div className="hero-bar hero-bar--4" />
      <div className="hero-bar hero-bar--1" />
      <div className="hero-bar hero-bar--2" />
      <div className="hero-bar hero-bar--3" />
    </div>
  );
}
