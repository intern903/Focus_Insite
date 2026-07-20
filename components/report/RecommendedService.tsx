"use client";

import { motion } from "framer-motion";
import { Check, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarMark from "@/components/StarMark";
import { SectionHeader } from "./BusinessSnapshot";
import type { RecommendedService as Service } from "@/lib/types";

// Every "Book a call" CTA points here — swap for your real booking link.
const BOOKING_URL = "https://soulful-labs-website.onrender.com/contact";

export function RecommendedService({ service }: { service: Service }) {
  return (
    <section>
      <SectionHeader index="03" title="Recommended Soulful Labs Service" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl p-[1.5px] bg-[linear-gradient(120deg,#f28482,#f6bd60,#84a59d)]"
      >
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-warm-white p-6 sm:p-8">
          {/* warm glow accents */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-blush/40 blur-3xl" />

          <div className="relative grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <Badge variant="glow" className="mb-3">
                <StarMark className="h-3.5 w-3.5" />
                {service.badge}
              </Badge>
              <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {service.name}
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-clay">
                {service.reason}
              </p>

              <Button
                size="lg"
                className="mt-6"
                onClick={() => window.open(BOOKING_URL, "_blank")}
              >
                <Calendar className="h-4 w-4" />
                {service.cta}
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="rounded-2xl border border-hairline bg-cream p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-clay">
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
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-ink">{o}</span>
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
