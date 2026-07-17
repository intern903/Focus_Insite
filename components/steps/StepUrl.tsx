"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function StepUrl({
  value,
  onChange,
  onNext,
}: {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
}) {
  const [touched, setTouched] = useState(false);
  const valid = value.trim().length > 3 && value.includes(".");

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-2xl flex-col items-center justify-center px-5 py-14 text-center">
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
      >
        <Sparkles className="h-3.5 w-3.5" />
        AI Business Advisor
      </motion.div>

      <motion.h1
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl"
      >
        Turn your website into a{" "}
        <span className="gradient-text">growth plan</span> in 30 seconds.
      </motion.h1>

      <motion.p
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-4 max-w-md text-balance text-base text-muted-foreground"
      >
        Drop in your website or Google Business Profile. Our AI analyzes it and
        returns a premium, actionable snapshot.
      </motion.p>

      <motion.div
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="glass mt-9 w-full rounded-2xl p-2.5"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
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
            variant="gradient"
            size="lg"
            onClick={onNext}
            disabled={!valid}
            className="group shrink-0"
          >
            Analyze
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </motion.div>

      {touched && !valid && (
        <p className="mt-3 text-xs text-amber-400/80">
          Enter a valid website or profile URL to continue.
        </p>
      )}

      <motion.div
        custom={4}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
      >
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-primary" /> Instant analysis
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" /> No signup needed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Consultant-grade
        </span>
      </motion.div>
    </div>
  );
}
