"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StarMark from "@/components/StarMark";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function StepUrl({
  value,
  onChange,
  onNext,
  onExample,
}: {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onExample?: () => void;
}) {
  const [touched, setTouched] = useState(false);
  const valid = value.trim().length > 3 && value.includes(".");

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-2xl flex-col items-center justify-center px-5 py-14 text-center">
      {/* ambient warm glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 hero-glow" />

      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-white/70 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.18em] text-teal"
      >
        <StarMark className="h-4 w-4" />
        AI Business Advisor
      </motion.div>

      <motion.h1
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl"
      >
        Turn your website into a{" "}
        <span className="text-gradient">
          <em>growth plan</em>
        </span>{" "}
        in 30 seconds.
      </motion.h1>

      <motion.p
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-5 max-w-md text-balance text-lg leading-relaxed text-clay"
      >
        Drop in your website or Google Business Profile. We read it and hand back
        a warm, actionable snapshot — no fluff.
      </motion.p>

      <motion.div
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="surface-card mt-9 w-full rounded-3xl p-2.5"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-clay/70" />
            <Input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onBlur={() => setTouched(true)}
              onKeyDown={(e) => e.key === "Enter" && valid && onNext()}
              placeholder="yourbusiness.com"
              className="border-0 bg-transparent pl-12 text-base focus-visible:ring-0"
              autoFocus
            />
          </div>
          <Button
            size="lg"
            onClick={onNext}
            disabled={!valid}
            className="shrink-0"
          >
            Analyze
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </motion.div>

      {touched && !valid && (
        <p className="mt-3 text-sm text-coral">
          Enter a valid website or profile URL to continue.
        </p>
      )}

      {onExample && (
        <motion.button
          type="button"
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          onClick={onExample}
          className="ink-underline mt-5 text-sm font-medium text-clay transition-colors hover:text-coral"
        >
          See an example report →
        </motion.button>
      )}

      <motion.div
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-clay"
      >
        <span className="inline-flex items-center gap-1.5">
          <Globe className="h-4 w-4 text-coral" /> Reads your homepage &amp; profile
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-4 w-4 text-amber" /> ~30 seconds, no signup
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-sage" /> 3 growth moves + action plan
        </span>
      </motion.div>
    </div>
  );
}
