"use client";

/**
 * Persists the user's form inputs (and a "resume" flag) across an error-boundary
 * remount or a reload, so "Try again" keeps their inputs and retries the same
 * request. sessionStorage, wrapped in try/catch, safe when unavailable.
 */
import type { BusinessInput } from "./types";

const INPUT_KEY = "slab:input";
const PENDING_KEY = "slab:pending";
const RETRY_KEY = "slab:retries";

export const MAX_RETRIES = 2;

function store(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function saveInput(input: BusinessInput) {
  try {
    store()?.setItem(INPUT_KEY, JSON.stringify(input));
  } catch {
    /* ignore */
  }
}

export function loadInput(): BusinessInput | null {
  try {
    const v = store()?.getItem(INPUT_KEY);
    return v ? (JSON.parse(v) as BusinessInput) : null;
  } catch {
    return null;
  }
}

export function setPending(on: boolean) {
  try {
    if (on) store()?.setItem(PENDING_KEY, "1");
    else store()?.removeItem(PENDING_KEY);
  } catch {
    /* ignore */
  }
}

export function isPending(): boolean {
  try {
    return store()?.getItem(PENDING_KEY) === "1";
  } catch {
    return false;
  }
}

export function getRetries(): number {
  try {
    return Number(store()?.getItem(RETRY_KEY) || "0") || 0;
  } catch {
    return 0;
  }
}

export function setRetries(n: number) {
  try {
    store()?.setItem(RETRY_KEY, String(n));
  } catch {
    /* ignore */
  }
}

export function clearInputStore() {
  try {
    const s = store();
    s?.removeItem(INPUT_KEY);
    s?.removeItem(PENDING_KEY);
    s?.removeItem(RETRY_KEY);
  } catch {
    /* ignore */
  }
}
