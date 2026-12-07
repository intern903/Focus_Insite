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
import {
  saveInput,
  loadInput,
  setPending,
  isPending,
  getRetries,
  setRetries,
  clearInputStore,
  MAX_RETRIES,
} from "@/lib/inputStore";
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

  // On mount: a shared ?r= report wins; otherwise restore saved inputs and, if an
  // analysis was interrupted (e.g. by an error-boundary remount), auto-resume it.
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
          setHydrated(true);
          return;
        }
      }
      const saved = loadInput();
      if (saved) {
        setData(saved);
        if (isPending()) {
          const retries = getRetries();
          if (retries < MAX_RETRIES) {
            setRetries(retries + 1);
            setHydrated(true);
            void runAnalysis(saved); // resume the same request, show loading
            return;
          }
          // Too many attempts — stop auto-retrying, land on the form with inputs kept.
          setPending(false);
          setStep(1);
        }
      }
    } catch {
      /* ignore malformed links / storage */
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once a report has rendered successfully, the attempt is done: clear resume state.
  useEffect(() => {
    if (step === 3 && report && !sharedView && !exampleView) {
      setPending(false);
      setRetries(0);
    }
  }, [step, report, sharedView, exampleView]);

  const update = (patch: Partial<BusinessInput>) =>
    setData((d) => {
      const next = { ...d, ...patch };
      saveInput(next);
      return next;
    });

  const runAnalysis = async (input: BusinessInput = data) => {
    setReport(null);
    setStep(2);
    saveInput(input);
    setPending(true); // mark "in progress" so an interrupted attempt can resume
    // Client-side timeout so the loading screen can't hang forever.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 28000);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
        signal: controller.signal,
      });
      if (res.ok) {
        const { report } = await res.json();
        // normalize defensively against a client-side fallback
        setReport(normalizeReport(report, analyze(input)));
        return;
      }
      throw new Error("bad response");
    } catch {
      // Timeout or failure → client-side fallback so the app never dead-ends.
      setReport(analyze(input));
    } finally {
      clearTimeout(timer);
    }
  };

  const currentDomain = (() => {
    try {
      const u = data.url.trim();
      if (!u) return undefined;
      return new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`).hostname.replace(
        /^www\./,
        ""
      );
    } catch {
      return undefined;
    }
  })();

  const showExample = () => {
    setReport(exampleReport());
    setExampleView(true);
    setStep(3);
  };

  const restart = () => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    clearInputStore();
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
              onNext={() => runAnalysis()}
              onBack={() => setStep(0)}
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="analysis" {...pageTransition}>
            <StepAnalysis report={report} onDone={() => setStep(3)} domain={currentDomain} />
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
