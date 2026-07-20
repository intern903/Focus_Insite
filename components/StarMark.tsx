/**
 * The Soulful Labs four-point star: the house mark.
 * Amber (top), coral (bottom), blush (right), sage (left), warm glowing centre.
 */

const LONG = "M24 24 C 24.8 15 25.1 9 24 2.5 C 22.9 9 23.2 15 24 24 Z";
const SHORT = "M24 24 C 24.7 19 24.9 14.5 24 9.5 C 23.1 14.5 23.3 19 24 24 Z";
const EVEN = "M24 24 C 24.7 18 24.9 13 24 7 C 23.1 13 23.3 18 24 24 Z";

const COLORS = {
  up: "#F6BD60", // amber
  right: "#F5CAC3", // blush
  down: "#F28482", // coral
  left: "#84A59D", // sage
};

export default function StarMark({
  className = "",
  ring = false,
  sparkles = false,
  tone = "multi",
  title,
}: {
  className?: string;
  ring?: boolean;
  sparkles?: boolean;
  tone?: "multi" | "mono";
  title?: string;
}) {
  if (tone === "mono") {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
        <path d={EVEN} fill="currentColor" transform="rotate(0 24 24)" />
        <path d={EVEN} fill="currentColor" transform="rotate(90 24 24)" />
        <path d={EVEN} fill="currentColor" transform="rotate(180 24 24)" />
        <path d={EVEN} fill="currentColor" transform="rotate(270 24 24)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id="star-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFDFA" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#F6BD60" stopOpacity="0.35" />
          <stop offset="1" stopColor="#F6BD60" stopOpacity="0" />
        </radialGradient>
      </defs>

      {ring && (
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#C08A5A"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeDasharray="0.2 3.1"
        />
      )}

      {sparkles && (
        <g fill="#B98A62" opacity="0.5">
          <path d="M40 13 c.3 1.7 .8 2.2 2.5 2.5 c-1.7 .3 -2.2 .8 -2.5 2.5 c-.3 -1.7 -.8 -2.2 -2.5 -2.5 c1.7 -.3 2.2 -.8 2.5 -2.5 z" />
          <path d="M9 32 c.25 1.4 .65 1.8 2 2.05 c-1.35 .25 -1.75 .65 -2 2 c-.25 -1.35 -.65 -1.75 -2 -2 c1.35 -.25 1.75 -.65 2 -2.05 z" />
          <circle cx="37" cy="35" r="0.9" />
          <circle cx="12" cy="14" r="0.9" />
        </g>
      )}

      <circle cx="24" cy="24" r="10" fill="url(#star-core)" />

      <path d={LONG} fill={COLORS.up} transform="rotate(0 24 24)" />
      <path d={LONG} fill={COLORS.down} transform="rotate(180 24 24)" />
      <path d={SHORT} fill={COLORS.right} transform="rotate(90 24 24)" />
      <path d={SHORT} fill={COLORS.left} transform="rotate(270 24 24)" />

      <circle cx="24" cy="1.4" r="0.9" fill={COLORS.up} />
      <circle cx="24" cy="46.6" r="0.9" fill={COLORS.down} />

      <circle cx="24" cy="24" r="1.4" fill="#FFFDFA" />
    </svg>
  );
}
