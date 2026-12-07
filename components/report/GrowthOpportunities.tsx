"use client";

import { OpportunityCard } from "./OpportunityCard";
import { SectionHeader } from "./BusinessSnapshot";
import type { AnalysisReport } from "@/lib/types";

export function GrowthOpportunities({ report }: { report: AnalysisReport }) {
  // Guard against a malformed/empty opportunity so the rest still render.
  const opps = (report.opportunities || []).filter(
    (o): o is NonNullable<typeof o> => !!o && typeof o === "object"
  );
  if (!opps.length) return null;
  return (
    <section>
      <SectionHeader index="03" title="Top 3 Growth Opportunities" />
      <div className="grid items-start gap-4 md:grid-cols-3">
        {opps.map((o, i) => (
          <OpportunityCard key={o.id || i} opp={o} index={i} report={report} />
        ))}
      </div>
    </section>
  );
}
