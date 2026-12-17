import type { Deliverable, WorkPackage } from "../data/types";

export const PROJECT_MONTHS = 24;

export interface GanttBar {
  code: string;
  offsetPercent: number;
  widthPercent: number;
}

export function ganttBar(wp: WorkPackage, totalMonths = PROJECT_MONTHS): GanttBar {
  if (wp.startMonth < 1 || wp.endMonth > totalMonths || wp.startMonth > wp.endMonth) {
    throw new Error(`Invalid months for ${wp.code}`);
  }
  const offset = ((wp.startMonth - 1) / totalMonths) * 100;
  const width = ((wp.endMonth - wp.startMonth + 1) / totalMonths) * 100;
  return {
    code: wp.code,
    offsetPercent: Math.round(offset * 100) / 100,
    widthPercent: Math.round(width * 100) / 100,
  };
}

export function deliverablesOf(wpCode: string, items: Deliverable[]): Deliverable[] {
  return items.filter((d) => d.wp === wpCode).sort((a, b) => a.code.localeCompare(b.code));
}

export function wpProgress(wpCode: string, items: Deliverable[]): number {
  const own = items.filter((d) => d.wp === wpCode);
  if (own.length === 0) return 0;
  return Math.round((own.filter((d) => d.status === "done").length / own.length) * 100);
}

export function overallProgress(items: Deliverable[]): number {
  if (items.length === 0) return 0;
  return Math.round((items.filter((d) => d.status === "done").length / items.length) * 100);
}
