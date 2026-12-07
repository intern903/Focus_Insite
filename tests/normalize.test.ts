/**
 * Tests for report response validation + lookup fallbacks.
 * Run with: npm test   (uses tsx; no runtime deps added to the app bundle)
 */
import { analyze } from "../lib/analyzer";
import { normalizeReport } from "../lib/normalize";
import { SUB_SCORE_KEYS } from "../lib/types";

let failures = 0;
function check(name: string, cond: boolean, extra?: unknown) {
  if (cond) {
    console.log(`  ✓ ${name}`);
  } else {
    failures++;
    console.error(`  ✗ ${name}`, extra ?? "");
  }
}

const fallback = analyze({
  url: "https://x.com",
  industry: "Other",
  industryOther: "Dev tools",
  businessType: "B2B",
  goal: "Increase revenue",
  challenges: ["Manual, repetitive work", "Poor conversion rates", "Slow customer support"],
});

// ── 1. Unexpected LLM-shaped response (the exact traits from the bug report) ──
console.log("unexpected LLM response:");
const unexpected = {
  business: { name: "Stripe", domain: "stripe.com", url: "https://stripe.com" },
  snapshot: {
    stage: "scale", // wrong casing
    maturity: "45", // string number
    subScores: [
      { key: "website", value: 44, potential: 54, note: "x" }, // lowercase key
      { key: "automation", value: "38" }, // string value, missing potential
      { key: "Retention", value: 50 },
      { key: "data", value: 40 },
    ],
    strengths: ["Great brand", "Strong product", "Loyal users"], // plain strings
    bottlenecks: [
      { title: "Manual work", impact: "high", effort: "medium" }, // lowercase enums
      { title: "Conversion", impact: "HIGH" },
    ],
    summary: "A scale business.",
  },
  opportunities: [
    { title: "Automate", icon: "Workflow", impact: "high", plan: ["a", "b"], tool: "Zapier" },
    { title: "Funnel", impact: "medium" }, // missing icon + plan
    { icon: "MessageCircle" }, // missing title
  ],
  service: { name: "Accelerator", reason: "Because" }, // missing why/outcomes
  actions: "not an array", // wrong type
};

const out = normalizeReport(unexpected, fallback);

check("stage canonicalised to Scale (respects model, fixes casing)", out.snapshot.stage === "Scale", out.snapshot.stage);
check("maturity coerced to a number", typeof out.snapshot.maturity === "number");
check("exactly 4 sub-scores in canonical order", out.snapshot.subScores.length === 4 && out.snapshot.subScores.every((s, i) => s.key === SUB_SCORE_KEYS[i]), out.snapshot.subScores.map((s) => s.key));
check("sub-score values are numbers", out.snapshot.subScores.every((s) => typeof s.value === "number"));
check("strengths are {text,evidence} objects", out.snapshot.strengths.every((s) => typeof s.text === "string" && typeof s.evidence === "string"));
check("bottleneck impact canonicalised", out.snapshot.bottlenecks.every((b) => ["High", "Medium", "Low"].includes(b.impact)), out.snapshot.bottlenecks.map((b) => b.impact));
check("every opportunity has a string icon", out.opportunities.every((o) => typeof o.icon === "string" && o.icon.length > 0), out.opportunities.map((o) => o.icon));
check("every opportunity has an array plan", out.opportunities.every((o) => Array.isArray(o.plan)));
check("opportunity impact canonicalised", out.opportunities.every((o) => ["High", "Medium", "Low"].includes(o.impact)), out.opportunities.map((o) => o.impact));
check("valid icon name preserved (Workflow)", out.opportunities.some((o) => o.icon === "Workflow"));
check("actions repaired to an array", Array.isArray(out.actions) && out.actions.length > 0);
check("service.why is always an array", Array.isArray(out.service.why));
check("service.outcomes is always an array", Array.isArray(out.service.outcomes));

// ── 2. Empty / garbage input falls back cleanly ──
console.log("garbage input:");
const g1 = normalizeReport({}, fallback);
check("empty object returns a full report", g1.opportunities.length > 0 && g1.snapshot.subScores.length === 4);
const g2 = normalizeReport(null, fallback);
check("null returns the fallback", g2 === fallback);
const g3 = normalizeReport("nope", fallback);
check("string returns the fallback", g3 === fallback);

// ── 3. Case-insensitive enum respects the model's value ──
console.log("enum casing:");
const stageMature = normalizeReport({ snapshot: { stage: "MATURE" } }, fallback);
check('stage "MATURE" → "Mature" (respected, not fallback)', stageMature.snapshot.stage === "Mature", stageMature.snapshot.stage);

console.log(failures === 0 ? "\nALL PASS" : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
