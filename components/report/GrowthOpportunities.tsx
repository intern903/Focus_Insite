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
            className="glass glass-hover sheen group relative flex flex-col overflow-hidden rounded-2xl p-5"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-80" />
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(124,58,237,0.25),rgba(34,211,238,0.15))] text-primary ring-1 ring-white/10">
                <DynamicIcon name={o.icon} className="h-5 w-5" />
              </div>
              <Badge variant={impactVariant(o.impact)}>
                <ArrowUpRight className="h-3 w-3" />
                {o.impact} impact
              </Badge>
            </div>
            <h3 className="text-base font-semibold leading-tight tracking-tight">
              {o.title}
            </h3>
            <p className="mt-2 text-sm leading-snug text-muted-foreground">
              {o.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
