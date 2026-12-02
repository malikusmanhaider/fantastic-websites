/** A drawn arrow for the round ‹ › buttons, so it sits exactly in the middle of the circle (font glyphs don't). */
export function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === "left" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"} />
    </svg>
  );
}

