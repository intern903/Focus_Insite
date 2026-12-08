"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Share2, Check, Globe, RefreshCw, Loader2, Calendar, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarMark from "@/components/StarMark";
import { BusinessSnapshot } from "./BusinessSnapshot";
import { QuickWins } from "./QuickWins";
import { ActionPlan } from "./ActionPlan";
import { GrowthOpportunities } from "./GrowthOpportunities";
import { RecommendedService } from "./RecommendedService";
import { SectionBoundary } from "./SectionBoundary";
import { CommandCenter } from "@/components/vision/CommandCenter";
import { buildShareUrl, exportToPdf } from "@/lib/export";
import { useCheckedActions } from "@/lib/useCheckedActions";
import { simulate } from "@/lib/score";
import type { AnalysisReport } from "@/lib/types";

export function Report({
  report,
  onRestart,
  shared = false,
  example = false,
}: {
  report: AnalysisReport;
  onRestart?: () => void;
  shared?: boolean;
  example?: boolean;
}) {
  const captureRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">("idle");

  const reportKey = `${report.business.domain}:${report.generatedAt}`;
  const { checked, toggle, reset } = useCheckedActions(reportKey);
  const sim = useMemo(
    () => simulate(report.snapshot.subScores, report.actions, checked),
    [report.snapshot.subScores, report.actions, checked]
  );
  const quickWins = report.actions.filter((a) => a.quickWin);

  const dateStr = new Date(report.generatedAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const handleDownload = async () => {
    if (!captureRef.current) return;
    setDownloading(true);
    try {
      await exportToPdf(
        captureRef.current,
        `${report.business.name.replace(/\s+/g, "-")}-Soulful-Labs-Report.pdf`
      );
    } catch (e) {
      console.error(e);
      alert("Could not generate the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const url = buildShareUrl(report);
    const shareData = {
      title: `${report.business.name} — Soulful Labs Report`,
      text: "Check out this AI business growth report from Soulful Labs.",
      url,
    };
    try {
      if (navigator.share && navigator.canShare?.(shareData)) {
        await navigator.share(shareData);
        setShareState("shared");
      } else {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
      }
      setTimeout(() => setShareState("idle"), 2200);
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
        setTimeout(() => setShareState("idle"), 2200);
      } catch {
        /* ignore */
      }
    }
  };

  const domainHref = report.business.url
    ? report.business.url
    : report.business.domain.startsWith("http")
      ? report.business.domain
      : `https://${report.business.domain}`;

  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-6">
      {/* Action bar (not captured) */}
      <div className="no-print mb-4 flex items-center justify-end gap-2">
        {example && (
          <span className="mr-auto rounded-full border border-amber/50 bg-amber/15 px-3 py-1 text-xs font-semibold text-[#8a5a00]">
            Example report
          </span>
        )}
        <Button variant="outline" size="sm" onClick={handleShare}>
          {shareState === "idle" ? (
            <Share2 className="h-4 w-4" />
          ) : (
            <Check className="h-4 w-4 text-sage" />
          )}
          {shareState === "copied" ? "Link copied" : shareState === "shared" ? "Shared" : "Share"}
        </Button>
        <Button size="sm" onClick={handleDownload} disabled={downloading}>
          {downloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {downloading ? "Preparing…" : "Download PDF"}
        </Button>
      </div>

      {/* Captured area (report header + all sections) */}
      <div ref={captureRef} className="space-y-9 rounded-2xl bg-cream">
        {/* Report header (#11) — name, URL, date; in PDF too */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <StarMark className="h-12 w-12" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {report.business.name}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-sage/40 bg-sage/15 px-2 py-0.5 text-[10px] font-semibold text-[#8a1f5a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                  Analyzed
                </span>
              </div>
              <a
                href={domainHref}
                target="_blank"
                rel="noreferrer"
                className="ink-underline mt-0.5 inline-flex items-center gap-1.5 text-sm text-clay transition-colors hover:text-berry"
              >
                <Globe className="h-3.5 w-3.5" />
                {report.business.domain}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-clay sm:flex-col sm:items-end sm:gap-0">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {dateStr}
            </span>
            <span className="text-xs text-clay/70">Soulful Labs · Business Advisor</span>
          </div>
        </motion.header>

        {/* Interactive showcase — lives on screen and in shared links; the PDF
            stays a clean document, so it's excluded from the capture. */}
        <div className="no-print">
          <SectionBoundary name="vision command center">
            <CommandCenter report={report} />
          </SectionBoundary>
        </div>

        {!report.basis.readable && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber/40 bg-amber/10 px-4 py-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#a05a00]" aria-hidden="true" />
            <p className="text-sm leading-snug text-ink/90">
              We couldn&apos;t read much from this site, so this report relies on your
              answers. Add a reachable public URL for site-specific evidence.
            </p>
          </div>
        )}

        <SectionBoundary name="quick wins">
          <QuickWins actions={quickWins} checked={checked} toggle={toggle} />
        </SectionBoundary>

        <SectionBoundary name="business snapshot">
          <BusinessSnapshot
            snapshot={report.snapshot}
            basisNote={report.basis.note}
            simSubScores={sim.subScores}
            simOverall={sim.overall}
          />
        </SectionBoundary>

        <SectionBoundary name="action plan">
          <ActionPlan
            actions={report.actions}
            subScores={report.snapshot.subScores}
            checked={checked}
            toggle={toggle}
            reset={reset}
            baseOverall={sim.base}
            simOverall={sim.overall}
            potentialOverall={sim.potential}
          />
        </SectionBoundary>

        <SectionBoundary name="growth opportunities">
          <GrowthOpportunities report={report} />
        </SectionBoundary>

        <SectionBoundary name="recommended service">
          <RecommendedService service={report.service} />
        </SectionBoundary>

        {/* Disclaimer — part of the captured area so it appears in the PDF */}
        <p className="border-t border-hairline pt-5 text-center text-xs leading-relaxed text-clay/80">
          Based on publicly available website information and your answers. Generated
          by Soulful Labs · {dateStr}. This report is guidance, not a guarantee.
        </p>
      </div>

      {/* Footer actions */}
      <div className="no-print mt-10 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 sm:flex-row">
        <p className="text-xs text-clay">Generated by Soulful Labs AI · {dateStr}</p>
        {onRestart && (
          <Button variant="ghost" size="sm" onClick={onRestart}>
            <RefreshCw className="h-4 w-4" />
            {shared || example ? "Analyze my business" : "Start over"}
          </Button>
        )}
      </div>
    </div>
  );
}
