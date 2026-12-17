import type { Deliverable } from "../data/types";

export function deliverablesOf(wpCode: string, items: Deliverable[]): Deliverable[] {
  return items.filter((d) => d.wp === wpCode).sort((a, b) => a.code.localeCompare(b.code));
}
