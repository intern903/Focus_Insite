"use client";

import { useState, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Wrench,
  CalendarCheck,
  ArrowRight,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Evidence } from "./Evidence";
import { BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Bottleneck, Impact } from "@/lib/types";

function impactVariant(i: Impact) {
  return i === "High" ? "high" : i === "Medium" ? "medium" : "low";
}

function BottleneckRow({ b }: { b: Bottleneck }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = useId();
  const btnId = useId();

  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.07]">
      <button
        id={btnId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-3 p-3.5 text-left transition-colors hover:bg-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
      >
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink">{b.title}</span>
            <Badge variant={impactVariant(b.impact)} className="px-2 py-0.5 text-[10px]">
              {b.impact}
            </Badge>
          </span>
          <span className="mt-0.5 block text-sm leading-snug text-clay">
            {b.summary}
          </span>
          <Evidence text={b.evidence} />
        </span>
        <ChevronDown
          className={cn(
            "mt-1 h-4 w-4 shrink-0 text-clay transition-transform duration-300",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-3 border-t border-amber/25 px-3.5 pb-4 pt-3">
              <Detail label="Why it's happening" icon={<Lightbulb className="h-3.5 w-3.5" />}>
                {b.why}
              </Detail>
              <Detail
                label="First step this week"
                icon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                {b.firstStep}
              </Detail>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <Badge variant="outline" className="gap-1.5">
                  <CalendarCheck className="h-3 w-3" />
                  {b.effortTag}
                </Badge>
                {b.tool && (
                  <Badge variant="default" className="gap-1.5">
                    <Wrench className="h-3 w-3" />
                    {b.tool}
                  </Badge>
                )}
              </div>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="ink-underline inline-flex items-center gap-1 text-sm font-medium text-coral"
              >
                Fix this with {b.serviceName}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Detail({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-clay">
        <span className="text-sage">{icon}</span>
        {label}
      </p>
      <p className="text-sm leading-snug text-ink/90">{children}</p>
    </div>
  );
}

export function Bottlenecks({ bottlenecks }: { bottlenecks: Bottleneck[] }) {
  return (
    <div className="space-y-2.5">
      {bottlenecks.map((b) => (
        <BottleneckRow key={b.id} b={b} />
      ))}
    </div>
  );
}
