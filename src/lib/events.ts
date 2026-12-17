import type { ProjectEvent } from "../data/types";

export interface SplitEvents {
  upcoming: ProjectEvent[];
  past: ProjectEvent[];
}

export function splitEvents(items: ProjectEvent[], today: string): SplitEvents {
  const upcoming = items
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = items.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}

export function totalParticipants(items: ProjectEvent[]): number {
  return items.reduce((sum, e) => sum + e.participants, 0);
}

export function isoToday(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}
