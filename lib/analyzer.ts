import type {
  AnalysisReport,
  BusinessInput,
  BusinessStage,
  Impact,
  Opportunity,
  RecommendedService,
} from "./types";

/**
 * A concise, consultant-grade heuristic engine.
 * Turns the user's inputs into a specific, scannable report.
 * (Optionally augmented by an LLM in the API route; this guarantees the
 * app always produces a high-quality, tailored result.)
 */

function extractDomain(raw: string): { name: string; domain: string } {
  let url = raw.trim();
  if (!url) return { name: "Your Business", domain: "your-business.com" };
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    const core = host.split(".")[0] || host;
    const name = core
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { name, domain: host };
  } catch {
    return { name: "Your Business", domain: raw };
  }
}

function pickStage(input: BusinessInput): BusinessStage {
  const c = input.challenges;
  const has = (s: string) => c.some((x) => x.toLowerCase().includes(s));
  // Signal weighting
  let score = 0;
  if (input.goal === "Build brand awareness") score -= 1;
  if (input.goal === "Generate more leads") score -= 0.5;
  if (input.goal === "Automate operations") score += 1;
  if (input.goal === "Expand to new markets") score += 1;
  if (input.goal === "Improve customer retention") score += 0.5;
  if (has("scaling the team")) score += 1.5;
  if (has("manual")) score += 0.5;
  if (has("visibility") || has("brand")) score -= 1;
  if (has("not enough leads")) score -= 0.5;
  if (input.businessType === "Local / Brick-and-mortar") score -= 0.5;
  if (input.businessType === "Marketplace") score += 0.5;

  if (score <= -1) return "Startup";
  if (score < 0.5) return "Growth";
  if (score < 1.5) return "Scale";
  return "Mature";
}

function maturityScore(input: BusinessInput): number {
  // Fewer digital gaps + automation-oriented goals => higher maturity.
  let base = 62;
  base -= input.challenges.length * 4;
  const c = input.challenges.join(" ").toLowerCase();
  if (c.includes("no data")) base -= 8;
  if (c.includes("manual")) base -= 6;
  if (c.includes("visibility")) base -= 5;
  if (input.goal === "Automate operations") base += 10;
  if (input.goal === "Expand to new markets") base += 6;
  if (input.industry.includes("SaaS")) base += 8;
  if (input.industry.includes("Fintech") || input.industry.includes("Finance"))
    base += 5;
  if (input.businessType === "Local / Brick-and-mortar") base -= 4;
  // clamp with a little variation seeded by name length
  base += (input.url.length % 5) - 2;
  return Math.max(28, Math.min(92, Math.round(base)));
}

function maturityLabel(score: number): string {
  if (score < 40) return "Early — big AI upside";
  if (score < 60) return "Developing — clear next steps";
  if (score < 78) return "Advancing — ready to compound";
  return "Advanced — optimize the edges";
}

function strengthsFor(input: BusinessInput): string[] {
  const bank: Record<string, string> = {
    "SaaS / Software": "Product-led foundation with recurring revenue potential",
    "E-commerce / Retail": "Direct customer relationships and transaction data",
    "Professional Services": "Deep expertise and high-trust client relationships",
    "Health & Wellness": "Loyal audience and strong word-of-mouth potential",
    "Real Estate": "High-value transactions and local market knowledge",
    "Food & Beverage": "Repeat local demand and strong brand affinity",
    "Marketing & Agency": "Creative capability and portfolio of results",
    Education: "Mission-driven audience and content advantage",
    "Finance & Fintech": "Trust-sensitive niche with clear ROI on efficiency",
    Manufacturing: "Established operations and process know-how",
    "Hospitality & Travel": "Experience-led brand and repeat guests",
  };
  const out: string[] = [];
  out.push(bank[input.industry] || "Clear market focus and a defined offer");

  if (input.goal === "Automate operations")
    out.push("Operationally mature — ready to leverage AI");
  else if (input.goal === "Generate more leads")
    out.push("Growth-hungry with clear demand to capture");
  else if (input.goal === "Increase revenue")
    out.push("Momentum and appetite to scale revenue");
  else out.push("Clear strategic goal to rally the team around");

  if (input.businessType === "B2B")
    out.push("High-value B2B relationships worth nurturing");
  else if (input.businessType === "Local / Brick-and-mortar")
    out.push("Strong local presence to amplify online");
  else out.push("Digital-first model that scales efficiently");

  return out.slice(0, 3);
}

function bottlenecksFor(input: BusinessInput): string[] {
  const map: Record<string, string> = {
    "Low online visibility": "Hard to be found by ready-to-buy customers",
    "Manual, repetitive work": "Team time lost to tasks AI can handle",
    "Not enough leads": "Pipeline too thin to hit growth targets",
    "Poor conversion rates": "Traffic isn't turning into revenue",
    "Slow customer support": "Response lag hurts retention and reviews",
    "No data / analytics": "Decisions made on gut, not signal",
    "Weak brand presence": "Blends in instead of standing out",
    "Scaling the team": "Growth outpacing systems and headcount",
  };
  const out = input.challenges.map((c) => map[c] || c);
  while (out.length < 3) {
    const fillers = [
      "Untapped automation across daily workflows",
      "No unified view of customer data",
      "Marketing effort not yet compounding",
    ];
    out.push(fillers[out.length % fillers.length]);
  }
  return out.slice(0, 3);
}

interface OppTemplate {
  match: (i: BusinessInput) => boolean;
  weight: (i: BusinessInput) => number;
  opp: Opportunity;
}

const OPP_BANK: OppTemplate[] = [
  {
    match: (i) => hasChallenge(i, "visibility") || i.goal === "Generate more leads",
    weight: (i) => (hasChallenge(i, "visibility") ? 3 : 1.5),
    opp: {
      icon: "Search",
      title: "Own Local & Organic Search",
      description:
        "Rank for the terms buyers actually use so qualified leads find you first.",
      impact: "High",
    },
  },
  {
    match: (i) => hasChallenge(i, "manual") || i.goal === "Automate operations",
    weight: (i) => (hasChallenge(i, "manual") ? 3 : 2),
    opp: {
      icon: "Workflow",
      title: "Automate Repetitive Workflows",
      description:
        "Deploy AI agents to handle busywork and free your team for high-value work.",
      impact: "High",
    },
  },
  {
    match: (i) => hasChallenge(i, "support") || hasChallenge(i, "retention"),
    weight: () => 2,
    opp: {
      icon: "MessageCircle",
      title: "AI-Powered Customer Support",
      description:
        "Answer instantly around the clock and turn support into a retention engine.",
      impact: "Medium",
    },
  },
  {
    match: (i) => hasChallenge(i, "conversion"),
    weight: () => 2.5,
    opp: {
      icon: "MousePointerClick",
      title: "Optimize Your Conversion Funnel",
      description:
        "Fix the leaks between visit and sale to lift revenue from existing traffic.",
      impact: "High",
    },
  },
  {
    match: (i) => hasChallenge(i, "data") || i.goal === "Increase revenue",
    weight: (i) => (hasChallenge(i, "data") ? 2.5 : 1),
    opp: {
      icon: "BarChart3",
      title: "Turn Data Into Decisions",
      description:
        "Unify your metrics into one dashboard so you act on signal, not guesswork.",
      impact: "Medium",
    },
  },
  {
    match: (i) => hasChallenge(i, "brand") || i.goal === "Build brand awareness",
    weight: () => 2,
    opp: {
      icon: "Sparkles",
      title: "Sharpen Brand & Content",
      description:
        "Ship a consistent, standout brand that earns trust and travels by word of mouth.",
      impact: "Medium",
    },
  },
  {
    match: (i) => i.goal === "Expand to new markets" || hasChallenge(i, "scaling"),
    weight: () => 1.8,
    opp: {
      icon: "Globe",
      title: "Build Systems to Scale",
      description:
        "Put repeatable, AI-assisted systems in place so growth doesn't break operations.",
      impact: "Medium",
    },
  },
  {
    match: (i) => i.goal === "Improve customer retention",
    weight: () => 1.6,
    opp: {
      icon: "HeartHandshake",
      title: "Automate Lifecycle Retention",
      description:
        "Trigger the right message at the right moment to keep customers coming back.",
      impact: "Medium",
    },
  },
];

function hasChallenge(i: BusinessInput, key: string): boolean {
  return i.challenges.some((c) => c.toLowerCase().includes(key));
}

function pickOpportunities(input: BusinessInput): Opportunity[] {
  const scored = OPP_BANK.filter((t) => t.match(input))
    .map((t) => ({ opp: t.opp, w: t.weight(input) }))
    .sort((a, b) => b.w - a.w);

  const picked: Opportunity[] = [];
  const seen = new Set<string>();
  for (const s of scored) {
    if (seen.has(s.opp.title)) continue;
    picked.push(s.opp);
    seen.add(s.opp.title);
    if (picked.length === 3) break;
  }
  // fill defaults if needed
  const defaults: Opportunity[] = [
    {
      icon: "Search",
      title: "Own Local & Organic Search",
      description:
        "Rank for the terms buyers actually use so qualified leads find you first.",
      impact: "High",
    },
    {
      icon: "Workflow",
      title: "Automate Repetitive Workflows",
      description:
        "Deploy AI agents to handle busywork and free your team for high-value work.",
      impact: "High",
    },
    {
      icon: "BarChart3",
      title: "Turn Data Into Decisions",
      description:
        "Unify your metrics into one dashboard so you act on signal, not guesswork.",
      impact: "Medium",
    },
  ];
  for (const d of defaults) {
    if (picked.length === 3) break;
    if (!seen.has(d.title)) {
      picked.push(d);
      seen.add(d.title);
    }
  }
  // Ensure at least one High impact appears first
  picked.sort((a, b) => impactRank(b.impact) - impactRank(a.impact));
  return picked.slice(0, 3);
}

function impactRank(i: Impact): number {
  return i === "High" ? 3 : i === "Medium" ? 2 : 1;
}

function pickService(
  input: BusinessInput,
  stage: BusinessStage
): RecommendedService {
  const automation =
    hasChallenge(input, "manual") || input.goal === "Automate operations";
  const leadGen =
    hasChallenge(input, "visibility") ||
    hasChallenge(input, "lead") ||
    input.goal === "Generate more leads" ||
    input.goal === "Build brand awareness";

  if (stage === "Startup") {
    return {
      badge: "Recommended",
      name: "Soulful Labs Launchpad",
      reason:
        "You're building momentum. A sharp digital foundation and AI-ready presence will help you get found and convert your first wave of customers.",
      outcomes: [
        "Launch a high-converting online presence",
        "Get discovered by your ideal customers",
        "Start capturing leads on autopilot",
      ],
      cta: "Book a Strategy Call",
    };
  }

  if (automation && (stage === "Scale" || stage === "Mature")) {
    return {
      badge: "Recommended",
      name: "Soulful Labs Accelerator",
      reason:
        "Your business has real traction but leans on manual processes. Custom internal AI tools will cut repetitive work and let your team scale without adding headcount.",
      outcomes: [
        "Save hours of operational time each week",
        "Improve team productivity and focus",
        "Scale confidently with AI systems",
      ],
      cta: "Book a Strategy Call",
    };
  }

  if (leadGen) {
    return {
      badge: "Recommended",
      name: "Soulful Labs Growth Engine",
      reason:
        "You have a strong offer but demand isn't compounding yet. An AI-driven growth system will boost visibility and turn more visitors into qualified leads.",
      outcomes: [
        "Increase visibility on Google & beyond",
        "Attract more qualified, ready-to-buy leads",
        "Convert traffic into predictable pipeline",
      ],
      cta: "Book a Strategy Call",
    };
  }

  return {
    badge: "Recommended",
    name: "Soulful Labs Scale OS",
    reason:
      "You've proven the model — now it's about compounding. An AI operating system unifies your data, automations, and growth so the whole business scales as one.",
    outcomes: [
      "Unify data into one source of truth",
      "Automate growth and operations end-to-end",
      "Scale revenue without scaling chaos",
    ],
    cta: "Book a Strategy Call",
  };
}

function summaryFor(input: BusinessInput, stage: BusinessStage): string {
  const goal = input.goal.toLowerCase();
  return `A ${stage.toLowerCase()}-stage ${input.industry.split(" /")[0].toLowerCase()} business focused on ${goal}, with clear room to grow through AI.`;
}

export function analyze(input: BusinessInput): AnalysisReport {
  const business = extractDomain(input.url);
  const stage = pickStage(input);
  const maturity = maturityScore(input);
  return {
    business,
    snapshot: {
      stage,
      maturity,
      maturityLabel: maturityLabel(maturity),
      strengths: strengthsFor(input),
      bottlenecks: bottlenecksFor(input),
      summary: summaryFor(input, stage),
    },
    opportunities: pickOpportunities(input),
    service: pickService(input, stage),
    generatedAt: new Date().toISOString(),
  };
}
