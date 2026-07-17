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

  const ready =
    data.industry && data.businessType && data.goal && data.challenges.length > 0;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item} className="text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Tell us about your business
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A few quick details so the analysis is tailored to you.
          </p>
        </motion.div>

        {/* Selects */}
        <motion.div variants={item} className="grid gap-4 sm:grid-cols-2">
          <div className="glass rounded-2xl p-5">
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
          </div>
          <div className="glass rounded-2xl p-5">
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
        <motion.div variants={item} className="glass rounded-2xl p-5">
          <Label className="mb-3 block">Primary Goal</Label>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => {
              const active = data.goal === g;
              return (
                <button
                  key={g}
                  onClick={() => update({ goal: g })}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-sm font-medium transition-all",
                    active
                      ? "border-primary/50 bg-primary/15 text-foreground shadow-[0_0_20px_-6px_hsl(var(--primary))]"
                      : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/20 hover:text-foreground"
                  )}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Challenges multi-select */}
        <motion.div variants={item} className="glass rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <Label>Biggest Challenges</Label>
            <span className="text-xs text-muted-foreground">
              Select all that apply
            </span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {CHALLENGES.map((c) => {
              const active = data.challenges.includes(c.label);
              return (
                <button
                  key={c.label}
                  onClick={() => toggleChallenge(c.label)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl border p-3 text-left transition-all",
                    active
                      ? "border-primary/50 bg-primary/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                      active
                        ? "bg-primary/20 text-primary"
                        : "bg-white/5 text-muted-foreground group-hover:text-foreground"
                    )}
                  >
                    <DynamicIcon name={c.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-sm font-medium",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {c.label}
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-md border transition-all",
                      active
                        ? "border-primary bg-primary text-white"
                        : "border-white/15"
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={item} className="flex items-center justify-between pt-1">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft /> Back
          </Button>
          <Button
            variant="gradient"
            size="lg"
            onClick={onNext}
            disabled={!ready}
            className="group"
          >
            Run AI Analysis
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
