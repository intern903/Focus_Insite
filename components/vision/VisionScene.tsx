"use client";

import type { SceneKey } from "@/lib/vision";

/**
 * Vision-board mockups: a stylised, on-brand picture of how the business could
 * look in each expansion — the name on a storefront, a phone, a box, a crate.
 * Procedural SVG (no external image calls); the brand name is woven in so the
 * owner can "see it".
 */

const C = {
  cream: "#FAF0E0",
  paper: "#FFFDF8",
  plum: "#5C1840",
  berry: "#8A1F5A",
  marigold: "#F6B21C",
  ink: "#1A0F16",
  sand: "#F3E4CC",
  line: "#E6D8C2",
};

function clampName(n: string, max = 16) {
  const s = (n || "Your Brand").trim();
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

export function VisionScene({
  scene,
  name,
  className = "",
}: {
  scene: SceneKey;
  name: string;
  className?: string;
}) {
  const label = clampName(name);
  const common = { width: "100%", height: "100%", viewBox: "0 0 320 200" } as const;

  switch (scene) {
    case "storefront":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} storefront`}>
          <rect width="320" height="200" fill={C.plum} />
          <rect x="34" y="60" width="252" height="120" rx="6" fill={C.paper} />
          {/* awning */}
          <path d="M28 60 L292 60 L278 86 L42 86 Z" fill={C.marigold} />
          {[52, 86, 120, 154, 188, 222, 256].map((x) => (
            <path key={x} d={`M${x} 60 L${x + 17} 60 L${x + 9} 86 L${x - 8 + 9} 86 Z`} fill={x % 68 < 34 ? C.marigold : C.cream} opacity="0.9" />
          ))}
          {/* sign */}
          <rect x="70" y="40" width="180" height="22" rx="11" fill={C.berry} />
          <text x="160" y="55" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="14" fill={C.cream}>{label}</text>
          {/* window + door */}
          <rect x="52" y="98" width="92" height="70" rx="4" fill={C.sand} />
          <rect x="176" y="98" width="92" height="70" rx="4" fill={C.sand} />
          <rect x="150" y="112" width="20" height="56" rx="3" fill={C.plum} />
          <circle cx="166" cy="140" r="2" fill={C.marigold} />
          {/* Dot in the window */}
          <circle cx="98" cy="128" r="12" fill={C.berry} />
          <ellipse cx="94" cy="125" rx="3.2" ry="3.6" fill="#fff" /><ellipse cx="101" cy="125" rx="3.2" ry="3.6" fill="#fff" />
          <circle cx="95" cy="125.5" r="1.5" fill={C.ink} /><circle cx="102" cy="125.5" r="1.5" fill={C.ink} />
        </svg>
      );

    case "phone":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} website`}>
          <rect width="320" height="200" fill={C.berry} />
          <rect x="116" y="26" width="88" height="160" rx="16" fill={C.ink} />
          <rect x="122" y="32" width="76" height="148" rx="10" fill={C.paper} />
          <rect x="146" y="36" width="28" height="4" rx="2" fill={C.ink} />
          {/* header bar with brand */}
          <rect x="122" y="44" width="76" height="22" fill={C.plum} />
          <text x="160" y="59" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="9" fill={C.cream}>{clampName(name, 12)}</text>
          {/* hero image + product cards */}
          <rect x="128" y="72" width="64" height="30" rx="4" fill={C.marigold} />
          <rect x="128" y="108" width="30" height="30" rx="4" fill={C.sand} />
          <rect x="162" y="108" width="30" height="30" rx="4" fill={C.sand} />
          <rect x="128" y="144" width="64" height="12" rx="6" fill={C.berry} />
          <text x="160" y="153" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="7" fill={C.cream}>Shop now</text>
          {/* cursor */}
          <path d="M196 150 l0 16 l5 -4 l3 7 l3 -1 l-3 -7 l6 0 z" fill={C.ink} />
        </svg>
      );

    case "marketplace":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} on a marketplace`}>
          <rect width="320" height="200" fill={C.sand} />
          <rect x="20" y="22" width="280" height="24" rx="12" fill={C.paper} stroke={C.line} />
          <circle cx="36" cy="34" r="5" fill={C.berry} />
          <text x="52" y="38" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="10" fill={C.plum}>{clampName(name, 18)} — store</text>
          {[0, 1, 2, 3].map((i) => {
            const x = 24 + (i % 4) * 72;
            return (
              <g key={i}>
                <rect x={x} y="60" width="60" height="118" rx="8" fill={C.paper} stroke={C.line} />
                <rect x={x + 8} y="70" width="44" height="40" rx="5" fill={i % 2 ? C.marigold : C.berry} />
                <rect x={x + 8} y="118" width="44" height="6" rx="3" fill={C.line} />
                <rect x={x + 8} y="130" width="30" height="6" rx="3" fill={C.line} />
                <rect x={x + 8} y="150" width="44" height="16" rx="8" fill={C.marigold} />
                <text x={x + 30} y="161" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="7" fill={C.ink}>Add</text>
              </g>
            );
          })}
        </svg>
      );

    case "scooter":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} quick delivery`}>
          <rect width="320" height="200" fill={C.plum} />
          <circle cx="200" cy="70" r="40" fill={C.marigold} opacity="0.25" />
          <text x="160" y="40" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="16" fill={C.cream}>Delivered in minutes</text>
          {/* box on scooter */}
          <rect x="120" y="96" width="46" height="40" rx="5" fill={C.berry} />
          <text x="143" y="120" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="9" fill={C.cream}>{clampName(name, 12)}</text>
          {/* scooter body */}
          <path d="M100 150 q20 -10 46 -10 l44 0 q18 0 26 14" fill="none" stroke={C.cream} strokeWidth="6" strokeLinecap="round" />
          <circle cx="110" cy="158" r="16" fill="none" stroke={C.cream} strokeWidth="6" />
          <circle cx="212" cy="158" r="16" fill="none" stroke={C.cream} strokeWidth="6" />
          <circle cx="110" cy="158" r="4" fill={C.marigold} /><circle cx="212" cy="158" r="4" fill={C.marigold} />
          {/* speed lines */}
          <path d="M60 110 h40 M50 130 h30 M64 150 h26" stroke={C.marigold} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case "box":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} own label`}>
          <rect width="320" height="200" fill={C.cream} />
          {/* box */}
          <path d="M110 70 L160 50 L210 70 L210 140 L160 160 L110 140 Z" fill={C.berry} />
          <path d="M110 70 L160 90 L210 70" fill="none" stroke={C.cream} strokeWidth="3" />
          <path d="M160 90 L160 160" stroke={C.cream} strokeWidth="3" />
          {/* label on box */}
          <rect x="120" y="98" width="40" height="44" rx="4" fill={C.paper} transform="skewY(11)" />
          <text x="140" y="118" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="8" fill={C.plum} transform="skewY(11)">{clampName(name, 10)}</text>
          <rect x="128" y="124" width="24" height="4" rx="2" fill={C.marigold} transform="skewY(11)" />
          {/* marigold tag */}
          <rect x="176" y="92" width="34" height="14" rx="7" fill={C.marigold} transform="skewY(-11)" />
          <text x="193" y="102" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="7" fill={C.ink} transform="skewY(-11)">OWN</text>
          <text x="160" y="186" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="10" fill={C.plum}>Your name on the shelf</text>
        </svg>
      );

    case "factory":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} manufacturing`}>
          <rect width="320" height="200" fill={C.plum} />
          <rect x="40" y="96" width="240" height="84" rx="6" fill={C.paper} />
          {/* roofline */}
          <path d="M40 96 l40 -26 l0 26 M90 96 l40 -26 l0 26 M140 96 l40 -26 l0 26 M190 96 l40 -26 l0 26 M240 96 l40 -26 l0 26" fill={C.sand} stroke={C.line} />
          {/* chimney + smoke(dot) */}
          <rect x="250" y="46" width="18" height="40" fill={C.berry} />
          <circle cx="259" cy="38" r="7" fill={C.marigold} opacity="0.7" />
          {/* sign */}
          <rect x="96" y="120" width="128" height="22" rx="6" fill={C.berry} />
          <text x="160" y="135" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="12" fill={C.cream}>{label}</text>
          <text x="160" y="164" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="9" fill={C.plum}>Made at the source</text>
        </svg>
      );

    case "map":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} franchise network`}>
          <rect width="320" height="200" fill={C.sand} />
          {/* abstract landmass */}
          <path d="M40 120 q30 -50 90 -40 q40 -40 110 -14 q50 10 40 60 q10 40 -60 44 q-70 24 -130 -6 q-60 -10 -50 -44 z" fill={C.cream} stroke={C.line} />
          {/* pins */}
          {[[90, 96], [150, 72], [210, 104], [120, 132], [196, 150], [250, 84]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y} c-8 0 -12 6 -12 12 c0 8 12 18 12 18 c0 0 12 -10 12 -18 c0 -6 -4 -12 -12 -12 z`} fill={i === 1 ? C.marigold : C.berry} />
              <circle cx={x} cy={y + 12} r="4" fill={C.cream} />
            </g>
          ))}
          <rect x="96" y="168" width="128" height="22" rx="11" fill={C.plum} />
          <text x="160" y="183" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="11" fill={C.cream}>{label} · everywhere</text>
        </svg>
      );

    case "export":
      return (
        <svg {...common} className={className} role="img" aria-label={`${name} export`}>
          <rect width="320" height="200" fill={C.plum} />
          <circle cx="160" cy="92" r="58" fill="none" stroke={C.cream} strokeWidth="2" opacity="0.4" />
          <path d="M120 70 q30 -14 80 0 M112 92 h96 M120 114 q30 14 80 0" fill="none" stroke={C.cream} strokeWidth="2" opacity="0.4" />
          <ellipse cx="160" cy="92" rx="22" ry="58" fill="none" stroke={C.cream} strokeWidth="2" opacity="0.4" />
          {/* container */}
          <rect x="112" y="140" width="96" height="36" rx="4" fill={C.marigold} />
          <path d="M120 140 v36 M136 140 v36 M152 140 v36 M168 140 v36 M184 140 v36 M200 140 v36" stroke={C.ink} strokeOpacity="0.2" />
          <rect x="128" y="150" width="64" height="16" rx="3" fill={C.plum} />
          <text x="160" y="162" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="9" fill={C.cream}>{clampName(name, 14)}</text>
          {/* flight dash */}
          <path d="M70 60 q90 -30 180 20" fill="none" stroke={C.marigold} strokeWidth="2.5" strokeDasharray="4 6" />
          <circle cx="250" cy="80" r="4" fill={C.marigold} />
        </svg>
      );

    default:
      return (
        <svg {...common} className={className} aria-hidden="true">
          <rect width="320" height="200" fill={C.sand} />
          <text x="160" y="104" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="16" fill={C.plum}>{label}</text>
        </svg>
      );
  }
}
