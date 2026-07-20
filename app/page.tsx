"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StepperBar } from "@/components/StepperBar";
import { StepUrl } from "@/components/steps/StepUrl";
import { StepBusinessInfo } from "@/components/steps/StepBusinessInfo";
import { StepAnalysis } from "@/components/steps/StepAnalysis";
import { Report } from "@/components/report/Report";
import { analyze } from "@/lib/analyzer";
import { decodeReport } from "@/lib/export";
import type { AnalysisReport, BusinessInput } from "@/lib/types";

const EMPTY: BusinessInput = {
  url: "",
  industry: "",
  businessType: "",
  goal: "",
  challenges: [],
};

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home() {
  const [step, setStep] = useState(0); // 0 url, 1 info, 2 analysis, 3 report
  const [data, setData] = useState<BusinessInput>(EMPTY);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [sharedView, setSharedView] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load a shared report from ?r= on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get("r");
    if (r) {
      const decoded = decodeReport(r);
      if (decoded) {
        setReport(decoded);
        setSharedView(true);
        setStep(3);
      }
    }
    setHydrated(true);
  }, []);

  const update = (patch: Partial<BusinessInput>) =>
    setData((d) => ({ ...d, ...patch }));

  const runAnalysis = async () => {
    setStep(2);
    // Kick off the request in parallel with the loading animation.
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const { report } = await res.json();
        setReport(report);
        return;
      }
      throw new Error("bad response");
    } catch {
      // Robust client-side fallback so the app never dead-ends.
      setReport(analyze(data));
    }
  };

  const restart = () => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    setData(EMPTY);
    setReport(null);
    setSharedView(false);
    setStep(0);
  };

  if (!hydrated) return <div className="min-h-screen bg-cream" />;

  return (
    <main className="grain min-h-screen bg-cream">
      <StepperBar current={step} />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="url" {...pageTransition}>
            <StepUrl
              value={data.url}
              onChange={(v) => update({ url: v })}
              onNext={() => setStep(1)}
            />
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="info" {...pageTransition}>
            <StepBusinessInfo
              data={data}
              update={update}
              onNext={runAnalysis}
              onBack={() => setStep(0)}
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="analysis" {...pageTransition}>
            <StepAnalysis onDone={() => setStep(3)} />
          </motion.div>
        )}

        {step === 3 && report && (
          <motion.div key="report" {...pageTransition}>
            <Report report={report} onRestart={restart} shared={sharedView} />
          </motion.div>
        )}

        {step === 3 && !report && (
          <motion.div
            key="finalizing"
            {...pageTransition}
            className="flex min-h-[calc(100vh-64px)] items-center justify-center"
          >
            <div className="flex flex-col items-center gap-4 text-clay">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-hairline border-t-coral" />
              <p className="text-sm">Finalizing your report…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
