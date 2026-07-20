"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/DynamicIcon";
import { SectionHeader } from "./BusinessSnapshot";
import type { Opportunity, Impact } from "@/lib/types";

const card = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

function impactVariant(i: Impact) {
  return i === "High" ? "high" : i === "Medium" ? "medium" : "low";
}

export function GrowthOpportunities({
  opportunities,
}: {
  opportunities: Opportunity[];
}) {
  return (
    <section>
      <SectionHeader index="02" title="Top 3 Growth Opportunities" />
      <div className="grid gap-4 md:grid-cols-3">
        {opportunities.map((o, i) => (
          <motion.div
            key={o.title}
            custom={i}
            variants={card}
            initial="hidden"
            animate="show"
            className="surface-card card-hover group relative flex flex-col overflow-hidden rounded-2xl p-5"
          >
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blush/50 blur-2xl transition-opacity group-hover:opacity-90" />
            <div className="relative mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-ink shadow-[0_10px_24px_-12px_rgba(242,132,130,0.8)]">
                <DynamicIcon name={o.icon} className="h-5 w-5" />
              </div>
              <Badge variant={impactVariant(o.impact)}>
                <ArrowUpRight className="h-3 w-3" />
                {o.impact} impact
              </Badge>
            </div>
            <h3 className="relative font-display text-lg font-semibold leading-tight tracking-tight text-ink">
              {o.title}
            </h3>
            <p className="relative mt-2 text-sm leading-snug text-clay">
              {o.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
