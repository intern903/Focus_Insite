export type BusinessStage = "Startup" | "Growth" | "Scale" | "Mature";
export type Impact = "High" | "Medium" | "Low";
export type Effort = "Easy" | "Medium" | "Involved";
export type SubScoreKey = "Website" | "Automation" | "Retention" | "Data";

export const SUB_SCORE_KEYS: SubScoreKey[] = [
  "Website",
  "Automation",
  "Retention",
  "Data",
];

export interface BusinessInput {
  url: string;
  industry: string;
  /** Free-text industry when "Other" is selected; passed to the analysis. */
  industryOther?: string;
  businessType: string;
  goal: string;
  challenges: string[];
}

/** One observed fact about the submitted site, or "" when nothing specific. */
export interface Strength {
  text: string;
  evidence: string;
}

export interface SubScore {
  key: SubScoreKey;
  label: string;
  value: number; // 0-100 current
  potential: number; // 0-100 reachable by acting
  note: string; // "Fix X to move from N to about M"
}

export interface Bottleneck {
  id: string;
  title: string; // short label (collapsed headline)
  summary: string; // one-line impact
  evidence: string; // "We noticed…" observed line (or "")
  why: string; // why it's happening
  firstStep: string; // a first step to take this week
  effort: Effort;
  effortTag: string; // e.g. "Easy · 1 hour"
  impact: Impact;
  tool: string; // suggested tool or approach
  serviceName: string; // which service this maps to
  subScore: SubScoreKey; // which sub-score it moves
}

export interface Opportunity {
  id: string;
  icon: string; // lucide icon name
  title: string;
  description: string;
  impact: Impact;
  evidence: string; // "We noticed…" (or "")
  plan: string[]; // 3 short steps
  tool: string; // one suggested tool
}

export interface RecommendedService {
  badge: string;
  name: string;
  reason: string;
  outcomes: string[];
  cta: string;
  why: string[]; // "Why this one" — 2 bullets tied to the user's findings
}

/** A single checkable action used by the Quick wins strip + Action plan. */
export interface Action {
  id: string;
  text: string;
  effort: Effort;
  effortTag: string; // "Easy · 1 hour"
  impact: Impact;
  points: number; // score lift when completed (weight from analysis)
  subScore: SubScoreKey; // which sub-score it lifts
  source: string; // bottleneck/quick-win it came from
  quickWin: boolean; // surfaced in the top strip
}

export interface Snapshot {
  stage: BusinessStage;
  maturity: number; // 0-100
  maturityLabel: string;
  subScores: SubScore[];
  strengths: Strength[];
  bottlenecks: Bottleneck[];
  summary: string;
}

export interface SiteBasis {
  readable: boolean; // could we read the site?
  note: string; // line shown under the score
  observed: string[]; // real things found on the site (loading + evidence)
}

export interface ReportMeta {
  industry: string;
  industryOther?: string;
  businessType: string;
  goal: string;
}

export interface AnalysisReport {
  business: { name: string; domain: string; url: string };
  meta: ReportMeta;
  snapshot: Snapshot;
  actions: Action[];
  opportunities: Opportunity[];
  service: RecommendedService;
  basis: SiteBasis;
  generatedAt: string;
  version: number;
}

export const REPORT_VERSION = 2;
