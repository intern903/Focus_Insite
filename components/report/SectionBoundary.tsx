"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";

/**
 * Wraps one report section. If that section throws while rendering, it shows a
 * small "couldn't load this part" card and keeps the rest of the report visible,
 * instead of taking the whole page down. Logs the error (and section name) for
 * debugging.
 */
export class SectionBoundary extends React.Component<
  { name: string; children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { name: string; children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown, info: unknown) {
    // eslint-disable-next-line no-console
    console.error(`[report] section "${this.props.name}" failed to render`, error, info);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="rounded-2xl border border-hairline bg-warm-white p-5">
          <p className="flex items-center gap-2 text-sm text-clay">
            <AlertTriangle className="h-4 w-4 text-[#a05a00]" />
            We couldn&apos;t load the <strong className="font-semibold">{this.props.name}</strong> section.
            The rest of your report is below.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
