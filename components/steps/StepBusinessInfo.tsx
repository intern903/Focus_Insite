"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { DynamicIcon } from "@/components/DynamicIcon";
import { cn } from "@/lib/utils";
import { INDUSTRIES, BUSINESS_TYPES, GOALS, CHALLENGES } from "@/lib/options";
import type { BusinessInput } from "@/lib/types";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function StepBusinessInfo({
  data,
  update,
  onNext,
  onBack,
}: {
  data: BusinessInput;
  update: (patch: Partial<BusinessInput>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const toggleChallenge = (c: string) => {
    const set = new Set(data.challenges);
    set.has(c) ? set.delete(c) : set.add(c);
    update({ challenges: Array.from(set) });
  };

  const needsOther = data.industry === "Other";
  const ready =
    data.industry &&
    (!needsOther || (data.industryOther || "").trim().length > 1) &&
    data.businessType &&
    data.goal &&
    data.challenges.length > 0;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item} className="text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-teal">
            A little context
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Tell us about your <em className="text-gradient">business</em>
          </h2>
          <p className="mt-4 text-lg text-clay">
            A few quick details so the analysis is tailored to you.
          </p>
        </motion.div>

        {/* Selects */}
        <motion.div variants={item} className="grid gap-4 sm:grid-cols-2">
          <div className="surface-card rounded-2xl p-5">
            <Label className="mb-2 block">Industry</Label>
            <Select
              value={data.industry}
              onValueChange={(v) => update({ industry: v })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                {INDUSTRIES.map((x) => (
                  <SelectItem key={x} value={x}>
                    {x}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {needsOther && (
              <div className="mt-3">
                <Input
                  value={data.industryOther || ""}
                  onChange={(e) => update({ industryOther: e.target.value })}
                  placeholder="Tell us your industry…"
                  aria-label="Your industry"
                  maxLength={60}
                  autoFocus
                />
              </div>
            )}
          </div>
          <div className="surface-card rounded-2xl p-5">
            <Label className="mb-2 block">Business Type</Label>
            <Select
              value={data.businessType}
              onValueChange={(v) => update({ businessType: v })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {BUSINESS_TYPES.map((x) => (
                  <SelectItem key={x} value={x}>
                    {x}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Goal as chips */}
        <motion.div variants={item} className="surface-card rounded-2xl p-5">
          <Label className="mb-3 block">Primary Goal</Label>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => {
              const active = data.goal === g;
              return (
                <button
                  key={g}
                  onClick={() => update({ goal: g })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    active
                      ? "border-transparent bg-coral text-ink shadow-[0_8px_20px_-10px_rgba(242,132,130,0.7)]"
                      : "border-hairline bg-cream text-clay hover:border-coral/40 hover:text-ink"
                  )}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Challenges multi-select */}
        <motion.div variants={item} className="surface-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <Label>Biggest Challenges</Label>
            <span className="text-xs text-clay">Select all that apply</span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {CHALLENGES.map((c) => {
              const active = data.challenges.includes(c.label);
              return (
                <button
                  key={c.label}
                  onClick={() => toggleChallenge(c.label)}
                  className={cn(
                    "group flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                    active
                      ? "border-coral/50 bg-blush/30"
                      : "border-hairline bg-cream hover:border-coral/30"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      active
                        ? "bg-coral/20 text-coral"
                        : "bg-warm-white text-clay group-hover:text-ink"
                    )}
                  >
                    <DynamicIcon name={c.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-sm font-medium",
                      active ? "text-ink" : "text-clay"
                    )}
                  >
                    {c.label}
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-md border transition-all",
                      active
                        ? "border-transparent bg-coral text-ink"
                        : "border-hairline"
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="flex items-center justify-between pt-1"
        >
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft /> Back
          </Button>
          <Button size="lg" onClick={onNext} disabled={!ready}>
            Run AI Analysis
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
