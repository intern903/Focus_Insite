"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Brain,
  Globe,
  Lightbulb,
  TrendingUp,
  FileText,
  Check,
  Loader2,
  Eye,
} from "lucide-react";
import type { AnalysisReport } from "@/lib/types";

const PHASES = [
  { icon: Brain, text: "Understanding your business…" },
  { icon: Globe, text: "Reading your website…" },
  { icon: Lightbulb, text: "Identifying AI opportunities…" },
  { icon: TrendingUp, text: "Finding growth opportunities…" },
  { icon: FileText, text: "Building your report…" },
];

const MIN_MS = 3800;

/**
 * Loading experience tied to the real pipeline: it advances through the actual
 * stages and does not finish until the analysis response has arrived. Once the
 * report is in, it reveals one real thing found on the site before handing off.
 */
export function StepAnalysis({
  report,
  onDone,
  domain,
}: {
  report: AnalysisReport | null;
  onDone: () => void;
  domain?: string;
}) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [slow, setSlow] = useState(false);
  const reduce = useReducedMotion();
  const doneRef = useRef(false);
  const reportRef = useRef(report);
  reportRef.current = report;

  // "Taking longer than usual" message if the response is slow to arrive.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!reportRef.current) setSlow(true);
    }, 14000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / MIN_MS, 1);
      const p = Math.floor(t * (PHASES.length - 1));
      setPhase(reportRef.current ? PHASES.length - 1 : p);

      const ready = !!reportRef.current && elapsed >= MIN_MS;
      setProgress(ready ? 100 : Math.min(94, Math.round(t * 94)));

      if (ready && !doneRef.current) {
        doneRef.current = true;
        // hold on the "found" reveal briefly, then hand off
        setTimeout(onDone, reduce ? 150 : 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const Active = PHASES[phase].icon;
  // Name the site being read during the "website" phase.
  const phaseText =
    phase === 1 && domain ? `Reading ${domain}…` : PHASES[phase].text;
  const observed = report?.basis.observed ?? [];
  const foundLine = report
    ? report.basis.readable && observed.length
      ? observed[0]
      : "We couldn't read the site — building from your answers."
    : "";

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-lg flex-col items-center justify-center px-5 py-14">
      <div className="pointer-events-none absolute inset-0 -z-10 hero-glow" />

      {/* Orb */}
      <div className="relative mb-10 flex h-40 w-40 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(246,178,28,0.5),transparent_70%)] blur-xl"
          animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-coral/30"
            style={{ inset: i * 14 }}
            animate={reduce ? undefined : { rotate: i % 2 ? -360 : 360 }}
            transition={{ duration: 8 + i * 4, repeat: Infinity, ease: "linear" }}
          />
        ))}
        <div className="surface-card relative flex h-24 w-24 items-center justify-center rounded-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={phase}
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0, rotate: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Active className="h-9 w-9 text-berry" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.h3
          key={phaseText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="max-w-full break-words text-center font-display text-2xl font-semibold tracking-tight text-ink"
        >
          {phaseText}
        </motion.h3>
      </AnimatePresence>

      {slow && !report && (
        <p className="mt-3 text-center text-sm text-clay">
          This is taking a little longer than usual — hang tight.
        </p>
      )}

      {/* Progress bar */}
      <div className="mt-7 w-full">
        <div className="h-2 w-full overflow-hidden rounded-full bg-hairline">
          <motion.div
            className="h-full rounded-full bg-brand-gradient"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>
        <div className="mt-2 flex justify-between text-sm text-clay">
          <span>Analyzing</span>
          <span className="tabular-nums">{progress}%</span>
        </div>
      </div>

      {/* One real thing found on the site */}
      <div className="mt-6 min-h-[48px] w-full">
        <AnimatePresence>
          {foundLine && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 rounded-xl border border-sage/30 bg-sage/10 px-3.5 py-3 text-sm text-ink/90"
            >
              <Eye className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>
                <span className="font-semibold text-[#8a1f5a]">Found:</span> {foundLine}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
