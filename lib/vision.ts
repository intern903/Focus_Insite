import type { AnalysisReport } from "./types";

/**
 * Vision engine — turns a report into the "where you could go" content for the
 * Command Center: value-chain expansion possibilities radiating from the
 * business, the industry's past, present scores, competitor moves and market
 * potential. Numbers are illustrative industry context (framed as ranges/
 * typicals), never invented specifics about this exact business.
 */

export type Direction = "forward" | "backward" | "upward" | "horizontal";
export type SceneKey =
  | "phone"
  | "storefront"
  | "marketplace"
  | "scooter"
  | "box"
  | "factory"
  | "map"
  | "export";

export interface Possibility {
  id: string;
  direction: Direction;
  dirLabel: string;
  title: string;
  icon: string;
  scene: SceneKey;
  blurb: string;
  stat: string;
  facts: string[];
  impact: "High" | "Medium" | "Transformational";
  effort: string;
  sceneCaption: string;
}

export interface IndustryEra {
  era: string;
  label: string;
  note: string;
}
export interface Competitor {
  kind: string;
  move: string;
}
export interface MarketStat {
  value: string;
  label: string;
  note: string;
}

export interface Vision {
  brand: string;
  domain: string;
  industry: string;
  category: string;
  businessType: string;
  stage: string;
  possibilities: Possibility[];
  eras: IndustryEra[];
  industryFacts: string[];
  competitors: Competitor[];
  market: MarketStat[];
  present: {
    websiteScore: number;
    maturity: number;
    maturityLabel: string;
    subScores: { label: string; value: number }[];
  };
}

interface Profile {
  category: string;
  noun: string; // the product/offering
  unit: string; // a sellable unit
  place: string; // a physical outlet
  maker: string; // production entity
  eras: IndustryEra[];
  facts: string[];
  market: MarketStat[];
}

const DEFAULT_PROFILE: Profile = {
  category: "your category",
  noun: "offering",
  unit: "package",
  place: "location",
  maker: "producer",
  eras: [
    { era: "Then", label: "Local & word-of-mouth", note: "One location, trust built face to face." },
    { era: "Recent", label: "The web arrived", note: "A website and listings opened a wider door." },
    { era: "Now", label: "AI + direct", note: "Small teams reach customers directly and automate the busywork." },
  ],
  facts: [
    "Customers increasingly discover and buy online first.",
    "Direct-to-customer models keep more margin and own the relationship.",
    "AI lets a lean team run like a much bigger one.",
  ],
  market: [
    { value: "Growing", label: "Online share", note: "More of this category sells online every year." },
    { value: "5×", label: "Loyalty edge", note: "Keeping a customer costs ~5× less than winning one." },
    { value: "2–3×", label: "Direct margin", note: "Selling direct typically beats wholesale margins." },
  ],
};

const PROFILES: Record<string, Profile> = {
  "Food & Beverage": {
    category: "food & beverage",
    noun: "blend",
    unit: "bag",
    place: "café",
    maker: "roastery",
    eras: [
      { era: "1900s", label: "The corner shop", note: "Trade was local, personal, cash on the counter." },
      { era: "1990s", label: "Shelves & chains", note: "Supermarkets and franchises set the pace." },
      { era: "Now", label: "Direct & craft", note: "Small brands sell direct and ship nationwide." },
    ],
    facts: [
      "Specialty & craft buyers pay a premium for a story and quality.",
      "Subscriptions turn a great product into predictable monthly revenue.",
      "A single viral post can sell a season of stock in a weekend.",
    ],
    market: [
      { value: "$9T+", label: "Global F&B", note: "One of the largest consumer categories on earth." },
      { value: "2–4×", label: "D2C margin", note: "Selling direct beats typical wholesale margins." },
      { value: "70%", label: "Repeat drivers", note: "Loyalty & subscriptions drive most F&B revenue." },
    ],
  },
  "Pets / Animals": {
    category: "pet care",
    noun: "pet product",
    unit: "kit",
    place: "pet store",
    maker: "manufacturer",
    eras: [
      { era: "Then", label: "Feed & supplies", note: "A practical local store for essentials." },
      { era: "Recent", label: "Pets became family", note: "Spend per pet climbed as care premiumised." },
      { era: "Now", label: "Brands & subscriptions", note: "D2C pet brands ship food and care monthly." },
    ],
    facts: [
      "Pet owners treat pets as family and spend accordingly.",
      "Subscription pet boxes and food have very high retention.",
      "Private-label pet lines carry some of the strongest margins in retail.",
    ],
    market: [
      { value: "$300B+", label: "Global pet market", note: "Still growing faster than most retail." },
      { value: "High", label: "Repeat rate", note: "Food & care are bought again and again." },
      { value: "25–40%", label: "Private-label margin", note: "Own-brand pet products are highly profitable." },
    ],
  },
  "E-commerce / Retail": {
    category: "retail",
    noun: "product",
    unit: "order",
    place: "store",
    maker: "supplier",
    eras: [
      { era: "Then", label: "Shop windows", note: "Footfall and location were everything." },
      { era: "Recent", label: "Marketplaces", note: "Amazon & co. became the new high street." },
      { era: "Now", label: "Own the channel", note: "Brands blend D2C, retail and quick commerce." },
    ],
    facts: [
      "Owning your storefront means owning the customer data.",
      "Quick commerce is reshaping how fast customers expect delivery.",
      "A recognisable brand converts far better than a generic seller.",
    ],
    market: [
      { value: "$6T+", label: "Global e-commerce", note: "And still taking share from offline." },
      { value: "2–3×", label: "Brand premium", note: "Branded products out-earn unbranded." },
      { value: "5×", label: "Retention edge", note: "Repeat buyers are far cheaper than new ones." },
    ],
  },
  "Health & Wellness": {
    category: "health & wellness",
    noun: "programme",
    unit: "plan",
    place: "studio",
    maker: "lab",
    eras: [
      { era: "Then", label: "In-person only", note: "Care and coaching happened face to face." },
      { era: "Recent", label: "Apps & content", note: "Wellness went digital and on-demand." },
      { era: "Now", label: "Hybrid & product", note: "Experts sell programmes, products and memberships." },
    ],
    facts: [
      "Trusted experts can productise their knowledge into recurring income.",
      "Memberships and cohorts turn one-off clients into a community.",
      "Wellness buyers pay premiums for results and credibility.",
    ],
    market: [
      { value: "$5T+", label: "Wellness economy", note: "One of the fastest-growing consumer spaces." },
      { value: "Recurring", label: "Membership value", note: "Subscriptions are valued far above one-offs." },
      { value: "High", label: "Trust premium", note: "Credibility commands higher prices." },
    ],
  },
  "Beauty & Personal Care": {
    category: "beauty & personal care",
    noun: "formula",
    unit: "set",
    place: "boutique",
    maker: "lab",
    eras: [
      { era: "Then", label: "Counters & salons", note: "Sold through department stores and salons." },
      { era: "Recent", label: "Influencer D2C", note: "Creator brands rewrote the rules." },
      { era: "Now", label: "Own-brand everywhere", note: "Private label + D2C + marketplace at once." },
    ],
    facts: [
      "Beauty is one of the most successful D2C and private-label categories.",
      "A strong brand and ritual drive repeat purchases.",
      "Content and community sell product better than ads.",
    ],
    market: [
      { value: "$600B+", label: "Global beauty", note: "Resilient and premiumising." },
      { value: "25–60%", label: "Own-brand margin", note: "Private label is highly profitable here." },
      { value: "High", label: "Repeat rate", note: "Consumables are bought on cycle." },
    ],
  },
  "Professional Services": {
    category: "professional services",
    noun: "service",
    unit: "engagement",
    place: "practice",
    maker: "team",
    eras: [
      { era: "Then", label: "Referrals only", note: "Growth came purely by word of mouth." },
      { era: "Recent", label: "Websites & content", note: "Expertise became discoverable online." },
      { era: "Now", label: "Productised & AI", note: "Experts package knowledge into scalable offers." },
    ],
    facts: [
      "Productising a service turns hours into a scalable asset.",
      "A sharp niche and content pull in better-fit clients.",
      "AI lets a small practice deliver like a large firm.",
    ],
    market: [
      { value: "Large", label: "Services spend", note: "Expertise is always in demand." },
      { value: "Scalable", label: "Productised offers", note: "Fixed-scope offers break the time-for-money trap." },
      { value: "Premium", label: "Niche pricing", note: "Specialists charge more than generalists." },
    ],
  },
  "SaaS / Software": {
    category: "software",
    noun: "product",
    unit: "seat",
    place: "platform",
    maker: "engineering team",
    eras: [
      { era: "Then", label: "Licensed software", note: "Sold in boxes, upgraded every few years." },
      { era: "Recent", label: "The cloud & SaaS", note: "Subscriptions replaced one-off licences." },
      { era: "Now", label: "AI-native", note: "Products ship intelligence, not just features." },
    ],
    facts: [
      "Recurring revenue is valued several times higher than one-off sales.",
      "Expansion revenue from existing users beats new logos.",
      "AI features are becoming table stakes and a moat.",
    ],
    market: [
      { value: "$300B+", label: "Global SaaS", note: "Still compounding double digits." },
      { value: "3–5×", label: "Recurring multiple", note: "Subscription revenue earns a premium valuation." },
      { value: "Land-expand", label: "Growth motion", note: "Grow inside accounts you already have." },
    ],
  },
};

interface Archetype {
  id: string;
  direction: Direction;
  dirLabel: string;
  icon: string;
  scene: SceneKey;
  impact: Possibility["impact"];
  effort: string;
  title: (p: Profile) => string;
  blurb: (p: Profile, brand: string) => string;
  stat: string;
  facts: (p: Profile) => string[];
  sceneCaption: (brand: string) => string;
}

const ARCHETYPES: Archetype[] = [
  {
    id: "d2c",
    direction: "forward",
    dirLabel: "Forward · to the customer",
    icon: "Globe",
    scene: "phone",
    impact: "High",
    effort: "Weeks",
    title: () => "Launch a D2C website",
    blurb: (p, b) => `Sell your ${p.noun} directly at ${slug(b)}.com and own the customer, the data and the margin.`,
    stat: "2–3× the margin of wholesale",
    facts: (p) => [
      `Every sale builds a list you own — not a marketplace's.`,
      `Direct pricing keeps 2–3× the margin of selling through others.`,
      `Your best ${p.unit}s become subscriptions and repeat orders.`,
    ],
    sceneCaption: (b) => `${b} — shop online`,
  },
  {
    id: "flagship",
    direction: "forward",
    dirLabel: "Forward · to the customer",
    icon: "Store",
    scene: "storefront",
    impact: "High",
    effort: "Months",
    title: (p) => `Open a flagship ${p.place}`,
    blurb: (p, b) => `A ${p.place} that becomes ${b}'s home — part shop, part stage for the brand.`,
    stat: "A flagship lifts recall ~3×",
    facts: (p) => [
      `A physical home makes the brand real and memorable.`,
      `In-person customers discover more and spend more per visit.`,
      `The ${p.place} doubles as content, community and credibility.`,
    ],
    sceneCaption: (b) => `${b} — the flagship`,
  },
  {
    id: "marketplace",
    direction: "forward",
    dirLabel: "Forward · to the customer",
    icon: "ShoppingBag",
    scene: "marketplace",
    impact: "Medium",
    effort: "Weeks",
    title: () => "Sell on marketplaces",
    blurb: (p, b) => `List ${b}'s ${p.unit}s where millions already shop and let discovery do the work.`,
    stat: "Reach millions of ready buyers",
    facts: (p) => [
      `Marketplaces bring built-in traffic and trust.`,
      `A fast, low-risk way to test demand in new regions.`,
      `Great for clearing ${p.unit}s and finding your bestsellers.`,
    ],
    sceneCaption: (b) => `${b} — on the marketplace`,
  },
  {
    id: "quick",
    direction: "forward",
    dirLabel: "Forward · to the customer",
    icon: "Zap",
    scene: "scooter",
    impact: "Medium",
    effort: "Weeks",
    title: () => "Go quick-commerce",
    blurb: (p, b) => `Put ${b} in customers' hands in minutes through rapid local delivery.`,
    stat: "Minutes, not days",
    facts: () => [
      `Convenience is now a reason to choose a brand.`,
      `Local delivery turns nearby demand into instant orders.`,
      `Partner with q-commerce apps or run your own radius.`,
    ],
    sceneCaption: (b) => `${b} — delivered fast`,
  },
  {
    id: "private-label",
    direction: "backward",
    dirLabel: "Backward · to supply",
    icon: "Package",
    scene: "box",
    impact: "High",
    effort: "Weeks",
    title: () => "Launch a private label",
    blurb: (p, b) => `Put the ${b} brand on proven ${p.noun}s and skip years of R&D.`,
    stat: "25–40% own-brand margin",
    facts: (p) => [
      `Own-brand ${p.noun}s carry far higher margins than reselling.`,
      `You control the recipe, the look and the price.`,
      `A fast route from "shop" to "brand people ask for".`,
    ],
    sceneCaption: (b) => `${b} — own label`,
  },
  {
    id: "manufacturing",
    direction: "backward",
    dirLabel: "Backward · to supply",
    icon: "Factory",
    scene: "factory",
    impact: "Transformational",
    effort: "Months+",
    title: (p) => `Become the ${p.maker}`,
    blurb: (p, b) => `Make it yourself and let ${b} control quality, cost and supply from the source.`,
    stat: "Cut cost of goods 20–35%",
    facts: () => [
      `Owning production protects margin and quality.`,
      `You can supply others — not just sell your own.`,
      `A durable moat competitors can't easily copy.`,
    ],
    sceneCaption: (b) => `${b} — made here`,
  },
  {
    id: "franchise",
    direction: "upward",
    dirLabel: "Upward · brand & scale",
    icon: "Network",
    scene: "map",
    impact: "Transformational",
    effort: "Months+",
    title: () => "Franchise the model",
    blurb: (p, b) => `License ${b} so others open ${p.place}s under your name — scale without your capital.`,
    stat: "Scale on others' capital",
    facts: (p) => [
      `Each new ${p.place} is funded and run by a partner.`,
      `Your brand and playbook become the product.`,
      `Royalties compound as the network grows.`,
    ],
    sceneCaption: (b) => `${b} — everywhere`,
  },
  {
    id: "export",
    direction: "upward",
    dirLabel: "Upward · brand & scale",
    icon: "Plane",
    scene: "export",
    impact: "High",
    effort: "Months",
    title: () => "Go export-ready",
    blurb: (p, b) => `Take ${b} across borders — your ${p.noun} on shelves and screens in new countries.`,
    stat: "Open whole new markets",
    facts: (p) => [
      `Demand for distinctive ${p.category} travels well.`,
      `One hero product can open a whole new country.`,
      `Cross-border selling is more accessible than ever.`,
    ],
    sceneCaption: (b) => `${b} — worldwide`,
  },
];

function slug(name: string): string {
  return (name || "brand").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function resolveIndustry(report: AnalysisReport): { label: string; profile: Profile } {
  const m = report.meta || ({} as any);
  const label =
    m.industry === "Other" && m.industryOther ? m.industryOther : m.industry || "";
  const profile = PROFILES[m.industry] || DEFAULT_PROFILE;
  return { label: label || profile.category, profile };
}

const DIR_LABEL: Record<Direction, string> = {
  forward: "Forward · to the customer",
  backward: "Backward · to supply",
  upward: "Upward · brand & scale",
  horizontal: "Sideways · adjacent",
};

function competitorsFor(category: string): Competitor[] {
  return [
    { kind: "A regional chain", move: `is expanding ${category} locations across the region.` },
    { kind: "A D2C upstart", move: `is winning younger buyers online with a sharp brand.` },
    { kind: "A marketplace seller", move: `is scaling fast on marketplaces and quick commerce.` },
  ];
}

export function buildVision(report: AnalysisReport): Vision {
  const { label: industry, profile } = resolveIndustry(report);
  const brand = report.business?.name || "Your Business";
  const websiteScore =
    report.snapshot?.subScores?.find((s) => s.key === "Website")?.value ??
    report.snapshot?.maturity ??
    50;

  const possibilities: Possibility[] = ARCHETYPES.map((a) => ({
    id: a.id,
    direction: a.direction,
    dirLabel: a.dirLabel || DIR_LABEL[a.direction],
    title: a.title(profile),
    icon: a.icon,
    scene: a.scene,
    blurb: a.blurb(profile, brand),
    stat: a.stat,
    facts: a.facts(profile),
    impact: a.impact,
    effort: a.effort,
    sceneCaption: a.sceneCaption(brand),
  }));

  return {
    brand,
    domain: report.business?.domain || "",
    industry,
    category: profile.category,
    businessType: report.meta?.businessType || "",
    stage: report.snapshot?.stage || "Growth",
    possibilities,
    eras: profile.eras,
    industryFacts: profile.facts,
    competitors: competitorsFor(profile.category),
    market: profile.market,
    present: {
      websiteScore,
      maturity: report.snapshot?.maturity ?? 50,
      maturityLabel: report.snapshot?.maturityLabel ?? "",
      subScores: (report.snapshot?.subScores ?? []).map((s) => ({
        label: s.label,
        value: s.value,
      })),
    },
  };
}
