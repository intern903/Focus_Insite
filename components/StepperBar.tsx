"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import StarMark from "@/components/StarMark";
import { cn } from "@/lib/utils";

const STEPS = ["Website", "Business", "Analysis", "Report"];

export function StepperBar({ current }: { current: number }) {
  const pct = (current / (STEPS.length - 1)) * 100;
  return (
    <div className="no-print sticky top-0 z-40 border-b border-hairline bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3.5">
        <div className="flex items-center gap-2.5 pr-2">
          <StarMark className="h-8 w-8 shrink-0" />
          <span className="hidden font-display text-lg font-semibold tracking-tight text-ink sm:block">
            Soulful&nbsp;Labs
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-between">
          {/* track */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-hairline" />
          <motion.div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-brand-gradient"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          {STEPS.map((label, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <div
                key={label}
                className="relative z-10 flex flex-col items-center gap-1"
              >
                <motion.div
                  initial={false}
                  animate={{ scale: active ? 1.12 : 1 }}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors",
                    done
                      ? "border-transparent bg-brand-gradient text-ink shadow-[0_6px_18px_-8px_rgba(242,132,130,0.7)]"
                      : active
                        ? "border-transparent bg-coral text-ink shadow-[0_6px_18px_-8px_rgba(242,132,130,0.7)]"
                        : "border-hairline bg-warm-white text-clay"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </motion.div>
                <span
                  className={cn(
                    "hidden text-[11px] font-medium transition-colors sm:block",
                    active ? "text-ink" : done ? "text-coral" : "text-clay"
                  )}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
