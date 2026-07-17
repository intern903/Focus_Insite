"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Globe,
  Lightbulb,
  TrendingUp,
  FileText,
  Check,
  Loader2,
} from "lucide-react";

const PHASES = [
  { icon: Brain, text: "Understanding your business…" },
  { icon: Globe, text: "Analyzing website…" },
  { icon: Lightbulb, text: "Identifying AI opportunities…" },
  { icon: TrendingUp, text: "Finding growth opportunities…" },
  { icon: FileText, text: "Building your report…" },
];

export function StepAnalysis({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const perPhase = 900;
    const total = perPhase * PHASES.length;
    const start = performance.now();

    const phaseTimer = setInterval(() => {
      setPhase((p) => Math.min(p + 1, PHASES.length - 1));
    }, perPhase);

    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        setTimeout(onDone, 350);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      clearInterval(phaseTimer);
      cancelAnimationFrame(raf);
    };
  }, [onDone]);

  const Active = PHASES[phase].icon;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-lg flex-col items-center justify-center px-5 py-14">
      {/* Orb */}
      <div className="relative mb-10 flex h-40 w-40 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.4),transparent_70%)] blur-xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-primary/30"
            style={{ inset: i * 14 }}
            animate={{ rotate: i % 2 ? -360 : 360 }}
            transition={{
              duration: 8 + i * 4,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
        <div className="glass relative flex h-24 w-24 items-center justify-center rounded-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={phase}
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0, rotate: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Active className="h-9 w-9 text-primary" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Message */}
      <AnimatePresence mode="wait">
        <motion.h3
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="text-center text-xl font-semibold tracking-tight"
        >
          {PHASES[phase].text}
        </motion.h3>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="mt-7 w-full">
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
          <motion.div
            className="h-full rounded-full bg-[linear-gradient(90deg,#7c3aed,#6366f1,#22d3ee)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>Analyzing</span>
          <span className="tabular-nums">{progress}%</span>
        </div>
      </div>

      {/* Checklist */}
      <div className="mt-8 w-full space-y-2">
        {PHASES.map((p, i) => {
          const complete = i < phase;
          const active = i === phase;
          return (
            <motion.div
              key={p.text}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: complete || active ? 1 : 0.35, x: 0 }}
              className="flex items-center gap-3 text-sm"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full ${
                  complete
                    ? "bg-primary text-white"
                    : active
                      ? "bg-primary/20 text-primary"
                      : "bg-white/5 text-muted-foreground"
                }`}
              >
                {complete ? (
                  <Check className="h-3 w-3" />
                ) : active ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>
              <span
                className={
                  complete || active ? "text-foreground" : "text-muted-foreground"
                }
              >
                {p.text.replace("…", "")}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
