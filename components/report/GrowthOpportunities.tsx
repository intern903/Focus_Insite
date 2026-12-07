"use client";

import { OpportunityCard } from "./OpportunityCard";
import { SectionHeader } from "./BusinessSnapshot";
import type { AnalysisReport } from "@/lib/types";

export function GrowthOpportunities({ report }: { report: AnalysisReport }) {
  return (
    <section>
      <SectionHeader index="03" title="Top 3 Growth Opportunities" />
      <div className="grid items-start gap-4 md:grid-cols-3">
        {report.opportunities.map((o, i) => (
          <OpportunityCard key={o.id} opp={o} index={i} report={report} />
        ))}
      </div>
    </section>
  );
}
