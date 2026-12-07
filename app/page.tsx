"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StepperBar } from "@/components/StepperBar";
import { StepUrl } from "@/components/steps/StepUrl";
import { StepBusinessInfo } from "@/components/steps/StepBusinessInfo";
import { StepAnalysis } from "@/components/steps/StepAnalysis";
import { Report } from "@/components/report/Report";
import { analyze } from "@/lib/analyzer";
import { normalizeReport } from "@/lib/normalize";
import { decodeReport } from "@/lib/export";
import { exampleReport } from "@/lib/example";
import type { AnalysisReport, BusinessInput } from "@/lib/types";

const EMPTY: BusinessInput = {
  url: "",
  industry: "",
  industryOther: "",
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
  const [exampleView, setExampleView] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load a shared report from ?r= on mount (normalized so old/partial links are safe).
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const r = params.get("r");
      if (r) {
        const decoded = decodeReport(r);
        if (decoded) {
          const fallback = analyze({
            url: (decoded as any)?.business?.url || "",
            industry: "",
            businessType: "",
            goal: "",
            challenges: [],
          });
          setReport(normalizeReport(decoded, fallback));
          setSharedView(true);
          setStep(3);
        }
      }
    } catch {
      /* ignore malformed links */
    }
    setHydrated(true);
  }, []);

  const update = (patch: Partial<BusinessInput>) =>
    setData((d) => ({ ...d, ...patch }));

  const runAnalysis = async () => {
    setReport(null);
    setStep(2);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const { report } = await res.json();
        // normalize defensively against a client-side fallback
        setReport(normalizeReport(report, analyze(data)));
        return;
      }
      throw new Error("bad response");
    } catch {
      // Client-side fallback so the app never dead-ends.
      setReport(analyze(data));
    }
  };

  const showExample = () => {
    setReport(exampleReport());
    setExampleView(true);
    setStep(3);
  };

  const restart = () => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    setData(EMPTY);
    setReport(null);
    setSharedView(false);
    setExampleView(false);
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
              onExample={showExample}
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
            <StepAnalysis report={report} onDone={() => setStep(3)} />
          </motion.div>
        )}

        {step === 3 && report && (
          <motion.div key="report" {...pageTransition}>
            <Report
              report={report}
              onRestart={restart}
              shared={sharedView}
              example={exampleView}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
