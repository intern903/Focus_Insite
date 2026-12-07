"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Per-report checklist state for the Quick wins strip + Action plan.
 * Persists to localStorage keyed per report, wrapped in try/catch, and keeps
 * working (in-memory) when storage is unavailable or throws.
 */
export function useCheckedActions(reportKey: string) {
  const storageKey = `slab:actions:${reportKey}`;
  const available = useRef(true);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  // Load once on mount / when the report changes.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      setChecked(raw ? (JSON.parse(raw) as Record<string, boolean>) : {});
    } catch {
      available.current = false;
      setChecked({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const persist = useCallback(
    (next: Record<string, boolean>) => {
      if (!available.current) return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        available.current = false;
      }
    },
    [storageKey]
  );

  const toggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const reset = useCallback(() => {
    setChecked({});
    persist({});
  }, [persist]);

  return { checked, toggle, reset };
}
