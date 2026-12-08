"use client";

import { SectionBoundary } from "./SectionBoundary";
import { CommandCenter } from "@/components/vision/CommandCenter";
import type { AnalysisReport } from "@/lib/types";

/**
 * The report IS the command center now — one dynamic dashboard. All the detail
 * (scores, action plan, priority moves, service, industry facts, competitors)
 * lives inside its expandable panels, not as a long scroll beneath it.
 */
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
  return (
    <div className="mx-auto max-w-6xl px-3 pb-10 pt-4 sm:px-5">
      <SectionBoundary name="vision command center">
        <CommandCenter
          report={report}
          onRestart={onRestart}
          shared={shared}
          example={example}
        />
      </SectionBoundary>
    </div>
  );
}
