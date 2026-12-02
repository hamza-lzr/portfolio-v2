/** Initials followed by a coral text cursor. In the nav the initials type in once, then the cursor blinks. */
export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-mark-text">HL</span>
      <i className="brand-cursor" />
    </span>
  );
}
