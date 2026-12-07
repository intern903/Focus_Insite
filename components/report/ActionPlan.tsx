"use client";

import { useMemo, useState, useEffect } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { ListChecks, RotateCcw, Check, ArrowDownWideNarrow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./BusinessSnapshot";
import { cn } from "@/lib/utils";
import type { Action, Effort, Impact, SubScore } from "@/lib/types";

function AnimatedNumber({ value }: { value: number }) {
  const [disp, setDisp] = useState(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      setDisp(value);
      return;
    }
    const controls = animate(disp, value, {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisp(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce]);
  return <>{disp}</>;
}

const effortRank: Record<Effort, number> = { Easy: 0, Medium: 1, Involved: 2 };
const impactRank: Record<Impact, number> = { High: 0, Medium: 1, Low: 2 };

export function ActionPlan({
  actions,
  subScores,
  checked,
  toggle,
  reset,
  baseOverall,
  simOverall,
  potentialOverall,
}: {
  actions: Action[];
  subScores: SubScore[];
  checked: Record<string, boolean>;
  toggle: (id: string) => void;
  reset: () => void;
  baseOverall: number;
  simOverall: number;
  potentialOverall: number;
}) {
  const [sortBy, setSortBy] = useState<"easy" | "impact">("impact");
  const reduce = useReducedMotion();
  const labelFor = (k: string) => subScores.find((s) => s.key === k)?.label ?? k;

  const sorted = useMemo(() => {
    const copy = [...actions];
    copy.sort((a, b) => {
      if (sortBy === "easy") {
        if (effortRank[a.effort] !== effortRank[b.effort])
          return effortRank[a.effort] - effortRank[b.effort];
        return impactRank[a.impact] - impactRank[b.impact];
      }
      if (impactRank[a.impact] !== impactRank[b.impact])
        return impactRank[a.impact] - impactRank[b.impact];
      return effortRank[a.effort] - effortRank[b.effort];
    });
    return copy;
  }, [actions, sortBy]);

  const doneCount = actions.filter((a) => checked[a.id]).length;
  const gained = simOverall - baseOverall;
  // bar widths
  const basePct = baseOverall;
  const simPct = simOverall;
  const potPct = potentialOverall;

  return (
    <section>
      <SectionHeader index="02" title="Your Action Plan" />
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        {/* Simulator header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-hairline bg-cream/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="font-display text-5xl font-semibold leading-none text-gradient">
                <AnimatedNumber value={simOverall} />
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-wider text-clay">
                Score now
              </p>
            </div>
            <div className="text-sm leading-snug text-clay">
              {gained > 0 ? (
                <p>
                  <span className="font-semibold text-sage">+{gained} points</span>{" "}
                  from {doneCount} action{doneCount === 1 ? "" : "s"} ticked.
                </p>
              ) : (
                <p>Tick actions below to see your score climb.</p>
              )}
              <p className="mt-0.5">
                Potential:{" "}
                <span className="font-semibold text-ink">{potentialOverall}</span> if
                you do them all.
              </p>
            </div>
          </div>
          <div className="min-w-[160px]">
            {/* potential bar */}
            <div
              className="relative h-3 w-full overflow-hidden rounded-full bg-hairline"
              role="img"
              aria-label={`Score ${simOverall} of a potential ${potentialOverall}`}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-sage/25"
                style={{ width: `${potPct}%` }}
              />
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient"
                initial={reduce ? false : { width: `${basePct}%` }}
                animate={{ width: `${simPct}%` }}
                transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-clay/70">
              <span>now</span>
              <span>potential {potentialOverall}</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div
            className="inline-flex rounded-full border border-hairline bg-cream p-0.5"
            role="group"
            aria-label="Sort actions"
          >
            <SortBtn active={sortBy === "impact"} onClick={() => setSortBy("impact")}>
              Highest impact
            </SortBtn>
            <SortBtn active={sortBy === "easy"} onClick={() => setSortBy("easy")}>
              Easiest first
            </SortBtn>
          </div>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-clay transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>

        {/* Actions */}
        <ul className="mt-3 space-y-2.5">
          {sorted.map((a) => {
            const on = !!checked[a.id];
            return (
              <li key={a.id}>
                <label
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all",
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
                      on
                        ? "border-transparent bg-sage text-white"
                        : "border-hairline bg-warm-white"
                    )}
                  >
                    {on && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block text-sm leading-snug",
                        on ? "text-clay line-through" : "text-ink"
                      )}
                    >
                      {a.text}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline" className="px-2 py-0.5 text-[10px]">
                        {a.effortTag}
                      </Badge>
                      <Badge
                        variant={
                          a.impact === "High"
                            ? "high"
                            : a.impact === "Medium"
                              ? "medium"
                              : "low"
                        }
                        className="px-2 py-0.5 text-[10px]"
                      >
                        {a.impact} impact
                      </Badge>
                      <span className="text-[10px] font-medium text-clay/70">
                        +{a.points} · {labelFor(a.subScore)}
                      </span>
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function SortBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage",
        active ? "bg-coral text-ink shadow-sm" : "text-clay hover:text-ink"
      )}
    >
      {active && <ArrowDownWideNarrow className="h-3 w-3" />}
      {children}
    </button>
  );
}
