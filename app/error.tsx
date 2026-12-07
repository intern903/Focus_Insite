"use client";

import { useEffect } from "react";
import {
  getRetries,
  clearInputStore,
  setPending,
  isPending,
  MAX_RETRIES,
} from "@/lib/inputStore";

/**
 * Branded, recoverable error boundary. Catches any client exception in the app
 * so visitors get a friendly screen (and a way to recover) instead of the raw
 * "Application error" white screen. Also surfaces the message/digest so issues
 * can be reported precisely.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error("Report advisor error:", error);
  }, [error]);

  const exhausted = getRetries() >= MAX_RETRIES;
  const canResume = isPending();

  const tryAgain = () => {
    // Keep the resume flag set so the remounted app re-runs the same analysis
    // with the preserved inputs; reset() clears the error boundary.
    setPending(true);
    reset();
  };

  const startOver = () => {
    clearInputStore();
    window.location.assign("/");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5">
      <div
        className="w-full max-w-md rounded-3xl border border-hairline bg-warm-white p-8 text-center shadow-[0_24px_48px_-16px_rgba(43,33,27,0.14)]"
        style={{ background: "#fffdfa", borderColor: "#e4d9cc", color: "#2b211b" }}
      >
        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{ background: "linear-gradient(100deg,#f28482,#f6bd60)" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 8v5M12 16.5v.5"
              stroke="#2b211b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="9" stroke="#2b211b" strokeWidth="1.6" />
          </svg>
        </div>
        <h1
          className="text-xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
        >
          {exhausted ? "Still having trouble" : "Something went sideways"}
        </h1>
        <p className="mt-2 text-sm" style={{ color: "#5a4a42" }}>
          {exhausted
            ? "We've tried a couple of times and it's still not working. Start over, or try a different website."
            : "The report hit an unexpected snag. Your inputs are safe — give it another try."}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          {!exhausted && (
            <button
              onClick={tryAgain}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
              style={{ background: "#f28482", color: "#2b211b" }}
            >
              {canResume ? "Try again" : "Reload"}
            </button>
          )}
          <button
            onClick={startOver}
            className="rounded-full border px-5 py-2.5 text-sm font-medium"
            style={{ borderColor: "rgba(43,33,27,0.25)", color: "#2b211b" }}
          >
            Start over
          </button>
        </div>
        {(error?.message || error?.digest) && (
          <details className="mt-5 text-left">
            <summary className="cursor-pointer text-xs" style={{ color: "#8a7a70" }}>
              Technical details
            </summary>
            <pre
              className="mt-2 overflow-auto rounded-lg p-2 text-[11px]"
              style={{ background: "#f7ede2", color: "#5a4a42", maxHeight: 160 }}
            >
              {error?.message}
              {error?.digest ? `\n\ndigest: ${error.digest}` : ""}
            </pre>
          </details>
        )}
      </div>
    </main>
  );
}
