import { NextRequest, NextResponse } from "next/server";
import { analyze } from "@/lib/analyzer";
import type { AnalysisReport, BusinessInput } from "@/lib/types";

export const runtime = "nodejs";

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
 * Optional LLM refinement. If a valid Anthropic key is configured we ask the
 * model to sharpen the copy while keeping the exact JSON shape. Any failure
 * (no key, network, bad JSON) silently falls back to the deterministic
 * consultant engine so the product always returns a great report.
 */
async function refineWithLLM(
  input: BusinessInput,
  base: AnalysisReport
): Promise<AnalysisReport> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || !key.startsWith("sk-ant-")) return base;

  const system =
    "You are a senior business consultant. Rewrite the given JSON report so every string is sharper, specific, and under 2 sentences. Keep the EXACT same JSON structure and keys. Do not add or remove fields. Keep icon names, impact values, stage, and numbers unchanged. Return ONLY valid JSON.";

  const prompt = `Business inputs: ${JSON.stringify(input)}\n\nDraft report to refine:\n${JSON.stringify(base)}`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 1500,
        system,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return base;
    const data = await res.json();
    const text: string = data?.content?.[0]?.text ?? "";
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return base;
    const parsed = JSON.parse(match[0]) as AnalysisReport;
    // Minimal shape validation
    if (parsed?.snapshot?.stage && Array.isArray(parsed?.opportunities)) {
      return { ...base, ...parsed, generatedAt: base.generatedAt };
    }
    return base;
  } catch {
    return base;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!isValidInput(body)) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    const base = analyze(body);
    const report = await refineWithLLM(body, base);
    return NextResponse.json({ report });
  } catch (e) {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
