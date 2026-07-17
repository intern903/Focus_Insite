"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  TrendingUp,
  Building2,
  Crown,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { CircularProgress } from "@/components/animated/CircularProgress";
import { Badge } from "@/components/ui/badge";
import type { Snapshot, BusinessStage } from "@/lib/types";
import { cn } from "@/lib/utils";

const STAGES: { key: BusinessStage; icon: typeof Rocket }[] = [
  { key: "Startup", icon: Rocket },
  { key: "Growth", icon: TrendingUp },
  { key: "Scale", icon: Building2 },
  { key: "Mature", icon: Crown },
];

const card = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function BusinessSnapshot({ snapshot }: { snapshot: Snapshot }) {
  return (
    <section>
      <SectionHeader index="01" title="Business Snapshot" />
      <div className="grid gap-4 md:grid-cols-2">
        {/* Stage */}
        <motion.div
          custom={0}
          variants={card}
          initial="hidden"
          animate="show"
          className="glass glass-hover rounded-2xl p-5"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Business Stage
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            {STAGES.map((s) => {
              const active = s.key === snapshot.stage;
              const Icon = s.icon;
              return (
                <div
                  key={s.key}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-1.5 rounded-xl border py-3 transition-all",
                    active
                      ? "border-primary/50 bg-primary/12 shadow-[0_0_24px_-8px_hsl(var(--primary))]"
                      : "border-white/8 bg-white/[0.02] opacity-55"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      active ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-[11px] font-semibold",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {s.key}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-sm leading-snug text-muted-foreground">
            {snapshot.summary}
          </p>
        </motion.div>

        {/* Maturity */}
        <motion.div
          custom={1}
          variants={card}
          initial="hidden"
          animate="show"
          className="glass glass-hover flex items-center gap-5 rounded-2xl p-5"
        >
          <CircularProgress value={snapshot.maturity} label="Score" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              AI &amp; Digital Maturity
            </p>
            <p className="mt-1.5 text-lg font-semibold leading-tight">
              {snapshot.maturityLabel}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              How ready you are to compound with AI.
            </p>
          </div>
        </motion.div>

        {/* Strengths */}
        <motion.div
          custom={2}
          variants={card}
          initial="hidden"
          animate="show"
          className="glass glass-hover rounded-2xl p-5"
        >
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Strengths
            </p>
          </div>
          <div className="space-y-2">
            {snapshot.strengths.map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2.5"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span className="text-sm leading-snug text-foreground/90">
                  {s}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottlenecks */}
        <motion.div
          custom={3}
          variants={card}
          initial="hidden"
          animate="show"
          className="glass glass-hover rounded-2xl p-5"
        >
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Bottlenecks
            </p>
          </div>
          <div className="space-y-2">
            {snapshot.bottlenecks.map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-amber-400/15 bg-amber-400/[0.06] px-3 py-2.5"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                <span className="text-sm leading-snug text-foreground/90">
                  {s}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeader({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="text-xs font-bold tabular-nums text-primary/70">
        {index}
      </span>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
    </div>
  );
}
