import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/analyzer";
import { fetchSiteSignals } from "@/lib/siteFetch";
import { normalizeReport } from "@/lib/normalize";
import { hasLLM, llmComplete, extractJson } from "@/lib/llm";
import type { AnalysisReport, BusinessInput } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

function isValidInput(b: any): b is BusinessInput {
  return (
    b &&
    typeof b.url === "string" &&
    typeof b.industry === "string" &&
    typeof b.businessType === "string" &&
    typeof b.goal === "string" &&
    Array.isArray(b.challenges)
  );
}

/**
 * LLM refinement. Given the deterministic draft + real site text, the model
 * sharpens copy and grounds evidence while keeping the exact schema. Output is
 * normalized over the deterministic draft, so anything missing or malformed is
 * safely backfilled — the page never breaks on model output.
 */
async function refineWithLLM(
  input: BusinessInput,
  siteText: string,
  readable: boolean,
  base: AnalysisReport
): Promise<AnalysisReport> {
  if (!hasLLM()) return base;

  const system = [
    "You are a senior business consultant writing a concise, scannable report.",
    "You will receive a DRAFT report as JSON plus optional website text.",
    "Rewrite the human-readable strings to be sharper, specific, and grammatical (never 'focused on improve'; write 'focused on improving').",
    "Use vocabulary that fits the business type — do not use sales-pipeline or revenue language for non-profits, marketplaces, or local businesses.",
    "For every `evidence` field: write ONE short sentence about something actually visible in the provided website text. If the website text is empty or nothing specific supports it, set evidence to an empty string. NEVER invent facts about the site.",
    "Keep the EXACT same JSON structure, keys, ids, icon names, impact/effort values, subScore keys, numbers (maturity, subScores values/potential, points) unchanged.",
    "Keep each string under 2 sentences. Return ONLY valid JSON, no prose.",
  ].join(" ");

  const prompt = [
    `Business inputs: ${JSON.stringify(input)}`,
    readable
      ? `Website text (observed):\n"""${siteText.slice(0, 2000)}"""`
      : "Website could not be read — leave every evidence field empty and keep basis.readable false.",
    `Draft report JSON to refine:\n${JSON.stringify(base)}`,
  ].join("\n\n");

  const text = await llmComplete({ system, prompt, maxTokens: 2200 });
  if (!text) return base;
  const parsed = extractJson(text);
  if (!parsed) return base;
  // Normalize over the trusted draft: backfills anything missing/invalid.
  const merged = normalizeReport(parsed, base);
  // preserve server-authoritative fields
  merged.generatedAt = base.generatedAt;
  merged.basis.readable = base.basis.readable;
  if (!readable) {
    merged.snapshot.strengths = merged.snapshot.strengths.map((s) => ({
      ...s,
      evidence: "",
    }));
    merged.snapshot.bottlenecks = merged.snapshot.bottlenecks.map((b) => ({
      ...b,
      evidence: "",
    }));
    merged.opportunities = merged.opportunities.map((o) => ({ ...o, evidence: "" }));
  }
  return merged;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!isValidInput(body)) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // 1) Read the actual site (graceful on failure).
    const signals = await fetchSiteSignals(body.url);
    // 2) Deterministic draft grounded in whatever we could observe.
    const base = analyze(body, signals);
    // 3) Optional LLM refinement, always normalized back over the draft.
    const report = await refineWithLLM(
      body,
      signals.textSample,
      signals.readable,
      base
    );

    return NextResponse.json({ report });
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
