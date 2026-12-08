"use client";

import { motion } from "framer-motion";
import { Zap, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Action } from "@/lib/types";

export function QuickWins({
  actions,
  checked,
  toggle,
}: {
  actions: Action[];
  checked: Record<string, boolean>;
  toggle: (id: string) => void;
}) {
  if (!actions.length) return null;
  const done = actions.filter((a) => checked[a.id]).length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card rounded-2xl p-5"
      aria-label="Quick wins this week"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient text-ink">
            <Zap className="h-4 w-4" />
          </span>
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
            Quick wins this week
          </h2>
        </div>
        <span
          className="rounded-full bg-sage/15 px-3 py-1 text-xs font-semibold text-[#8a1f5a]"
          aria-live="polite"
        >
          {done} of {actions.length} done
        </span>
      </div>

      <ul className="grid gap-2.5 sm:grid-cols-3">
        {actions.map((a) => {
          const on = !!checked[a.id];
          return (
            <li key={a.id}>
              <label
                className={cn(
                  "flex h-full cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-all",
                  on
                    ? "border-sage/50 bg-sage/10"
                    : "border-hairline bg-cream hover:border-coral/30"
                )}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(a.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-sage",
                    on ? "border-transparent bg-sage text-white" : "border-hairline bg-warm-white"
                  )}
                >
                  {on && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-sm leading-snug",
                      on ? "text-clay line-through" : "text-ink"
                    )}
                  >
                    {a.text}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-clay/80">
                    {a.effortTag}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
