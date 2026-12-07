"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SubScore } from "@/lib/types";

/**
 * Sub-score mini bars. `sim` optionally overrides the displayed value (used by
 * the Action plan simulator to show the "potential" value rising).
 */
export function SubScores({
  subScores,
  sim,
}: {
  subScores: SubScore[];
  sim?: Record<string, number>;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {subScores.map((s) => {
        const shown = sim ? Math.round(sim[s.key] ?? s.value) : s.value;
        const gained = sim ? shown - s.value : 0;
        return (
          <div key={s.key}>
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-ink">{s.label}</span>
              <span className="tabular-nums text-sm font-semibold text-ink">
                {shown}
                {gained > 0 && (
                  <span className="ml-1 text-xs font-semibold text-sage">
                    +{gained}
                  </span>
                )}
                <span className="text-clay/60">/100</span>
              </span>
            </div>
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-hairline">
              {/* potential (ghost) */}
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-sage/25"
                style={{ width: `${s.potential}%` }}
                aria-hidden="true"
              />
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient"
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${shown}%` }}
                transition={{ duration: reduce ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p className="mt-1.5 text-xs leading-snug text-clay">{s.note}</p>
          </div>
        );
      })}
    </div>
  );
}
