/** The rim of a vast dark planet: a thin bright arc with an atmospheric glow above it. */
export function Horizon({ variant = "hero" }: { variant?: "hero" | "footer" }) {
  return (
    <div className={`horizon horizon--${variant}`} aria-hidden="true">
      <div className="horizon-planet" />
      <div className="horizon-rim" />
      <div className="horizon-flare" />
    </div>
  );
}
