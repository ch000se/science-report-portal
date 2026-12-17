import type { Kpi } from "../data/types";

export type KpiStatus = "achieved" | "on_track" | "behind";

export const TOLERANCE = 15;

export function progressPercent(kpi: Pick<Kpi, "plan" | "fact">): number {
  if (kpi.plan <= 0) {
    throw new Error("Plan must be positive");
  }
  return Math.round((kpi.fact / kpi.plan) * 100);
}

export function expectedPercent(start: string, end: string, today: string): number {
  const from = Date.parse(start);
  const to = Date.parse(end);
  const now = Date.parse(today);
  if (Number.isNaN(from) || Number.isNaN(to) || Number.isNaN(now) || from >= to) {
    throw new Error("Invalid project period");
  }
  const share = (now - from) / (to - from);
  return Math.round(Math.min(1, Math.max(0, share)) * 100);
}

export function kpiStatus(kpi: Pick<Kpi, "plan" | "fact">, expected: number): KpiStatus {
  const progress = progressPercent(kpi);
  if (progress >= 100) return "achieved";
  return progress >= expected - TOLERANCE ? "on_track" : "behind";
}

export function summarize(items: Pick<Kpi, "plan" | "fact">[], expected: number) {
  const summary: Record<KpiStatus, number> = { achieved: 0, on_track: 0, behind: 0 };
  for (const k of items) summary[kpiStatus(k, expected)]++;
  return summary;
}
