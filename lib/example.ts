import { analyze } from "./analyzer";
import type { AnalysisReport } from "./types";
import type { SiteSignals } from "./siteFetch";

/** A realistic, grounded example report (client-safe, no network). */
export function exampleReport(): AnalysisReport {
  const signals: SiteSignals = {
    readable: true,
    url: "https://brightbrew-coffee.com",
    finalUrl: "https://brightbrew-coffee.com",
    title: "BrightBrew Coffee — Neighbourhood Roastery & Café",
    description: "Small-batch coffee, fresh pastries and a warm place to work.",
    h1: "Your neighbourhood roastery",
    wordCount: 240,
    hasHttps: true,
    hasBooking: false,
    hasContact: true,
    hasPhone: true,
    hasForm: false,
    hasAnalytics: false,
    hasChat: false,
    hasEcommerce: false,
    hasBlog: false,
    social: ["Instagram", "Facebook"],
    observed: [
      'Your page title reads "BrightBrew Coffee — Neighbourhood Roastery & Café".',
      "No online booking or scheduling link was visible.",
      "No analytics tracking was detected on the homepage.",
      "Social links found: Instagram, Facebook.",
    ],
    textSample: "Small-batch coffee, fresh pastries and a warm place to work.",
  };

  const report = analyze(
    {
      url: "https://brightbrew-coffee.com",
      industry: "Food & Beverage",
      businessType: "Local / Brick-and-mortar",
      goal: "Generate more leads",
      challenges: [
        "Low online visibility",
        "Manual, repetitive work",
        "No data / analytics",
      ],
    },
    signals
  );
  report.business.name = "BrightBrew Coffee";
  return report;
}
