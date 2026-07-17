export type BusinessStage = "Startup" | "Growth" | "Scale" | "Mature";
export type Impact = "High" | "Medium" | "Low";

export interface BusinessInput {
  url: string;
  industry: string;
  businessType: string;
  goal: string;
  challenges: string[];
}

export interface Opportunity {
  icon: string; // lucide icon name
  title: string;
  description: string;
  impact: Impact;
}

export interface RecommendedService {
  badge: string;
  name: string;
  reason: string;
  outcomes: string[];
  cta: string;
}

export interface Snapshot {
  stage: BusinessStage;
  maturity: number; // 0-100
  maturityLabel: string;
  strengths: string[];
  bottlenecks: string[];
  summary: string;
}

export interface AnalysisReport {
  business: {
    name: string;
    domain: string;
  };
  snapshot: Snapshot;
  opportunities: Opportunity[];
  service: RecommendedService;
  generatedAt: string;
}
