import type { Action, SubScore, SubScoreKey } from "./types";
import { SUB_SCORE_KEYS } from "./types";

export interface SimResult {
  subScores: Record<string, number>; // key -> simulated value
  overall: number; // simulated overall
  base: number; // base overall
  potential: number; // overall if every action is done
}

const MAX = 95;

/** Pure: simulate scores as actions get checked. Weights come from the data. */
export function simulate(
  subScores: SubScore[],
  actions: Action[],
  checked: Record<string, boolean>
): SimResult {
  const add: Record<string, number> = {};
  const addAll: Record<string, number> = {};
  SUB_SCORE_KEYS.forEach((k) => {
    add[k] = 0;
    addAll[k] = 0;
  });
  for (const a of actions) {
    addAll[a.subScore] = (addAll[a.subScore] ?? 0) + a.points;
    if (checked[a.id]) add[a.subScore] = (add[a.subScore] ?? 0) + a.points;
  }

  const sim: Record<string, number> = {};
  const baseVals: number[] = [];
  const simVals: number[] = [];
  const potVals: number[] = [];
  for (const s of subScores) {
    const simVal = Math.min(MAX, s.value + (add[s.key] ?? 0));
    sim[s.key] = simVal;
    baseVals.push(s.value);
    simVals.push(simVal);
    potVals.push(Math.min(MAX, s.value + (addAll[s.key] ?? 0)));
  }

  const mean = (xs: number[]) =>
    xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0;

  return {
    subScores: sim,
    overall: mean(simVals),
    base: mean(baseVals),
    potential: mean(potVals),
  };
}
