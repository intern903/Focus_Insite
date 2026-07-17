"use client";

import { motion } from "framer-motion";
import { Sparkles, Check, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./BusinessSnapshot";
import type { RecommendedService as Service } from "@/lib/types";

export function RecommendedService({ service }: { service: Service }) {
  return (
    <section>
      <SectionHeader index="03" title="Recommended Soulful Labs Service" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-border relative overflow-hidden rounded-2xl"
      >
        <div className="glass relative overflow-hidden rounded-[calc(1.25rem-1.5px)] p-6 sm:p-8">
          {/* glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <Badge variant="glow" className="mb-3">
                <Sparkles className="h-3 w-3" />
                {service.badge}
              </Badge>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {service.name}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {service.reason}
              </p>

              <Button
                variant="gradient"
                size="lg"
                className="group mt-6"
                onClick={() =>
                  window.open("https://soulful-labs-website.onrender.com/", "_blank")
                }
              >
                <Calendar className="h-4 w-4" />
                {service.cta}
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Expected Outcome
              </p>
              <div className="space-y-3">
                {service.outcomes.map((o, i) => (
                  <motion.div
                    key={o}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium">{o}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
