"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Website", "Business", "Analysis", "Report"];

export function StepperBar({ current }: { current: number }) {
  const pct = (current / (STEPS.length - 1)) * 100;
  return (
    <div className="no-print sticky top-0 z-40 border-b border-white/5 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3.5">
        <div className="flex items-center gap-2 pr-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#7c3aed,#6366f1)] shadow-lg shadow-primary/30">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            Soulful Labs
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-between">
          {/* track */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/8" />
          <motion.div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#7c3aed,#22d3ee)]"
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
                  animate={{
                    scale: active ? 1.15 : 1,
                    backgroundColor: done
                      ? "rgb(124,58,237)"
                      : active
                        ? "rgb(99,102,241)"
                        : "hsl(240 15% 14%)",
                  }}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold",
                    done || active
                      ? "border-transparent text-white shadow-lg shadow-primary/30"
                      : "border-white/10 text-muted-foreground"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </motion.div>
                <span
                  className={cn(
                    "hidden text-[11px] font-medium transition-colors sm:block",
                    active
                      ? "text-foreground"
                      : done
                        ? "text-primary/80"
                        : "text-muted-foreground"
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
