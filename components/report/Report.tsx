"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Share2,
  Check,
  Globe,
  Sparkles,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BusinessSnapshot } from "./BusinessSnapshot";
import { GrowthOpportunities } from "./GrowthOpportunities";
import { RecommendedService } from "./RecommendedService";
import { buildShareUrl, exportToPdf } from "@/lib/export";
import type { AnalysisReport } from "@/lib/types";

export function Report({
  report,
  onRestart,
  shared = false,
}: {
  report: AnalysisReport;
  onRestart?: () => void;
  shared?: boolean;
}) {
  const captureRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">(
    "idle"
  );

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

  return (
    <div className="mx-auto max-w-5xl px-5 pb-16 pt-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#7c3aed,#6366f1)] shadow-lg shadow-primary/30">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                {report.business.name}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Analyzed
              </span>
            </div>
            <a
              href={
                report.business.domain.startsWith("http")
                  ? report.business.domain
                  : `https://${report.business.domain}`
              }
              target="_blank"
              rel="noreferrer"
              className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <Globe className="h-3 w-3" />
              {report.business.domain}
            </a>
          </div>
        </div>

        <div className="no-print flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare}>
            {shareState === "idle" ? (
              <Share2 className="h-4 w-4" />
            ) : (
              <Check className="h-4 w-4 text-emerald-400" />
            )}
            {shareState === "copied"
              ? "Link copied"
              : shareState === "shared"
                ? "Shared"
                : "Share"}
          </Button>
          <Button
            variant="gradient"
            size="sm"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {downloading ? "Preparing…" : "Download PDF"}
          </Button>
        </div>
      </motion.div>

      {/* Captured area */}
      <div ref={captureRef} className="space-y-9 rounded-2xl">
        <BusinessSnapshot snapshot={report.snapshot} />
        <GrowthOpportunities opportunities={report.opportunities} />
        <RecommendedService service={report.service} />
      </div>

      {/* Footer actions */}
      <div className="no-print mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          Generated by Soulful Labs AI ·{" "}
          {new Date(report.generatedAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
        {onRestart && (
          <Button variant="ghost" size="sm" onClick={onRestart}>
            <RefreshCw className="h-4 w-4" />
            {shared ? "Analyze my business" : "Start over"}
          </Button>
        )}
      </div>
    </div>
  );
}
