/** Small lightning glyph, retained for decorative use; inherits brand colour via currentColor. */
export function Spark({ className = "h-6 w-6 text-brand-lime" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <path d="M36 6 15 37h15l-4 21 23-32H34z" fill="currentColor" />
    </svg>
  );
}

/**
 * Dan's original Wired Electrical Services logo.
 * light = true  → rendered on a dark surface: use the badge version (logo on a soft #F3F5F2 pill)
 *                 so the black outlines, the black cord on the "i" and the red text stay crisp.
 * light = false → rendered on a light surface: use the transparent logo directly.
 */
export function Logo({ light = true }: { light?: boolean }) {
  const size = "h-10 w-auto object-contain sm:h-11 md:h-12";
  return light ? (
    <img
      src="/images/wired-logo-badge-360.webp"
      width={360}
      height={144}
      alt="Wired Electrical Services"
      decoding="async"
      className={`${size} rounded-xl shadow-sm ring-1 ring-white/15`}
    />
  ) : (
    <img src="/images/wired-logo.png" width={814} height={311} alt="Wired Electrical Services" decoding="async" className={size} />
  );
}
