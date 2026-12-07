"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Wrench,
  MessageCircleQuestion,
  Loader2,
  Send,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/DynamicIcon";
import { Evidence } from "./Evidence";
import { BOOKING_URL } from "@/lib/site";
import type { AnalysisReport, Impact, Opportunity } from "@/lib/types";

const SUGGESTED = ["How would I start?", "What would it cost?", "What tools do I need?"];

function impactVariant(i: Impact) {
  return i === "High" ? "high" : i === "Medium" ? "medium" : "low";
}

export function OpportunityCard({
  opp,
  index,
  report,
}: {
  opp: Opportunity;
  index: number;
  report: AnalysisReport;
}) {
  const reduce = useReducedMotion();
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [lastQ, setLastQ] = useState("");

  async function ask(q: string) {
    const query = q.trim();
    if (!query || loading) return;
    setLastQ(query);
    setError("");
    setAnswer("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          report,
          opportunityId: opp.id,
          question: query,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
      } else {
        setAnswer(data.answer || "");
      }
    } catch {
      setError("Couldn't reach the advisor. Check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card card-hover group relative flex flex-col overflow-hidden rounded-2xl p-5"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blush/50 blur-2xl transition-opacity group-hover:opacity-90" />

      <div className="relative mb-4 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-ink shadow-[0_10px_24px_-12px_rgba(242,132,130,0.8)]">
          <DynamicIcon name={opp.icon} className="h-5 w-5" />
        </div>
        <Badge variant={impactVariant(opp.impact)}>
          <ArrowUpRight className="h-3 w-3" />
          {opp.impact} impact
        </Badge>
      </div>

      <h3 className="relative font-display text-lg font-semibold leading-tight tracking-tight text-ink">
        {opp.title}
      </h3>
      <p className="relative mt-2 text-sm leading-snug text-clay">{opp.description}</p>
      <Evidence text={opp.evidence} />

      {/* mini-plan */}
      {Array.isArray(opp.plan) && opp.plan.length > 0 && (
        <ol className="relative mt-4 space-y-2 border-t border-hairline pt-3">
          {opp.plan.map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-ink/90">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral/15 text-[11px] font-semibold text-coral">
                {i + 1}
              </span>
              <span className="leading-snug">{step}</span>
            </li>
          ))}
        </ol>
      )}

      {opp.tool && (
        <div className="relative mt-3">
          <Badge variant="default" className="gap-1.5">
            <Wrench className="h-3 w-3" />
            {opp.tool}
          </Badge>
        </div>
      )}

      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noreferrer"
        className="ink-underline relative mt-3 inline-flex items-center gap-1 text-sm font-medium text-coral"
      >
        Want help with this?
        <ArrowRight className="h-3.5 w-3.5" />
      </a>

      {/* follow-up Q&A */}
      <div className="relative mt-4 border-t border-hairline pt-4">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-clay">
          <MessageCircleQuestion className="h-3.5 w-3.5 text-sage" />
          Ask a follow-up
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED.map((s) => (
            <button
              key={s}
              type="button"
              disabled={loading}
              onClick={() => ask(s)}
              className="rounded-full border border-hairline bg-cream px-2.5 py-1 text-xs font-medium text-clay transition-colors hover:border-coral/40 hover:text-ink disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              {s}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(question);
            setQuestion("");
          }}
          className="mt-2 flex items-center gap-2"
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={200}
            placeholder="Ask about this opportunity…"
            aria-label={`Ask a follow-up about ${opp.title}`}
            className="h-10 w-full rounded-xl border border-hairline bg-warm-white px-3 text-sm text-ink placeholder:text-clay/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:border-sage"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send question"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral text-ink transition-all hover:bg-brand-gradient disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </form>

        {/* answer / loading / error */}
        <div aria-live="polite" className="mt-2">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-xl border border-hairline bg-cream px-3 py-2.5 text-sm text-clay"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin text-coral" />
                Thinking about “{lastQ}”…
              </motion.div>
            )}
            {!loading && answer && (
              <motion.div
                key="answer"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-sage/30 bg-sage/10 px-3 py-2.5"
              >
                <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4d6b62]">
                  <Sparkles className="h-3 w-3" />
                  Advisor
                </p>
                <p className="text-sm leading-snug text-ink/90">{answer}</p>
              </motion.div>
            )}
            {!loading && error && (
              <motion.div
                key="error"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between gap-2 rounded-xl border border-coral/40 bg-coral/10 px-3 py-2.5 text-sm text-ink/90"
              >
                <span>{error}</span>
                {lastQ && (
                  <button
                    type="button"
                    onClick={() => ask(lastQ)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-coral hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Retry
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
