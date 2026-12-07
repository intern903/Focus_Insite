"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  TrendingUp,
  Building2,
  Crown,
  CheckCircle2,
  AlertTriangle,
  Info,
} from "lucide-react";
import { CircularProgress } from "@/components/animated/CircularProgress";
import { SubScores } from "./SubScores";
import { Bottlenecks } from "./Bottlenecks";
import { Evidence } from "./Evidence";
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

export function BusinessSnapshot({
  snapshot,
  basisNote,
  simSubScores,
  simOverall,
}: {
  snapshot: Snapshot;
  basisNote: string;
  simSubScores?: Record<string, number>;
  simOverall?: number;
}) {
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
          className="surface-card card-hover rounded-2xl p-5"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-clay">
            Business Stage
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            {STAGES.map((s) => {
              const active =
                s.key.toLowerCase() === String(snapshot.stage ?? "").toLowerCase();
              const Icon = s.icon;
              return (
                <div
                  key={s.key}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-1.5 rounded-xl border py-3 transition-all",
                    active
                      ? "border-coral/50 bg-blush/30 shadow-[0_10px_26px_-14px_rgba(242,132,130,0.7)]"
                      : "border-hairline bg-cream opacity-60"
                  )}
                >
                  <Icon className={cn("h-5 w-5", active ? "text-coral" : "text-clay")} />
                  <span
                    className={cn(
                      "text-[11px] font-semibold",
                      active ? "text-ink" : "text-clay"
                    )}
                  >
                    {s.key}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-sm leading-snug text-clay">{snapshot.summary}</p>
        </motion.div>

        {/* Maturity */}
        <motion.div
          custom={1}
          variants={card}
          initial="hidden"
          animate="show"
          className="surface-card card-hover rounded-2xl p-5"
        >
          <div className="flex items-center gap-5">
            <CircularProgress value={simOverall ?? snapshot.maturity} label="Score" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-clay">
                AI &amp; Digital Maturity
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold leading-tight text-ink">
                {snapshot.maturityLabel}
              </p>
              <p className="mt-1 text-sm text-clay">
                A blended view across your website, automation, retention, and data.
              </p>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-1.5 border-t border-hairline pt-3 text-xs leading-snug text-clay/90">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay/70" aria-hidden="true" />
            {basisNote}
          </p>
        </motion.div>
      </div>

      {/* Sub-scores */}
      <motion.div
        custom={2}
        variants={card}
        initial="hidden"
        animate="show"
        className="surface-card mt-4 rounded-2xl p-5"
      >
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-clay">
          Score breakdown
        </p>
        <SubScores subScores={snapshot.subScores} sim={simSubScores} />
      </motion.div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {/* Strengths */}
        <motion.div
          custom={3}
          variants={card}
          initial="hidden"
          animate="show"
          className="surface-card card-hover rounded-2xl p-5"
        >
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-sage" />
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-clay">
              Strengths
            </p>
          </div>
          <div className="space-y-2.5">
            {snapshot.strengths.map((s, i) => (
              <div
                key={i}
                className="rounded-xl border border-sage/25 bg-sage/10 px-3 py-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span className="text-sm leading-snug text-ink/90">{s.text}</span>
                </div>
                {s.evidence && <div className="pl-4"><Evidence text={s.evidence} /></div>}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottlenecks (accordion) */}
        <motion.div
          custom={4}
          variants={card}
          initial="hidden"
          animate="show"
          className="surface-card rounded-2xl p-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#c88a2e]" />
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-clay">
                Bottlenecks
              </p>
            </div>
            <span className="text-[11px] text-clay/70">Tap to expand</span>
          </div>
          <Bottlenecks bottlenecks={snapshot.bottlenecks} />
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="text-xs font-bold tabular-nums text-coral">{index}</span>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
      <div className="h-px flex-1 bg-gradient-to-r from-hairline to-transparent" />
    </div>
  );
}
