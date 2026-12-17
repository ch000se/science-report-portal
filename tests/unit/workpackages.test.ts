import { describe, expect, it } from "vitest";
import { deliverables, workPackages } from "../../src/data/workpackages";
import { deliverablesOf, ganttBar } from "../../src/lib/workpackages";

describe("work packages", () => {
  it("returns deliverables of a work package sorted by code", () => {
    expect(deliverablesOf("WP2", deliverables).map((d) => d.code)).toEqual([
      "D2.1",
      "D2.2",
      "D2.3",
    ]);
  });

  it("every deliverable belongs to an existing work package", () => {
    const codes = new Set(workPackages.map((w) => w.code));
    for (const d of deliverables) expect(codes.has(d.wp)).toBe(true);
  });

  it("computes gantt bar position", () => {
    expect(
      ganttBar({ code: "WP", title: { uk: "", en: "" }, lead: "", startMonth: 1, endMonth: 6 }),
    ).toEqual({ code: "WP", offsetPercent: 0, widthPercent: 25 });
    expect(
      ganttBar({ code: "WP", title: { uk: "", en: "" }, lead: "", startMonth: 13, endMonth: 24 }),
    ).toEqual({ code: "WP", offsetPercent: 50, widthPercent: 50 });
  });

  it("rejects invalid month ranges", () => {
    expect(() =>
      ganttBar({ code: "WP", title: { uk: "", en: "" }, lead: "", startMonth: 7, endMonth: 3 }),
    ).toThrow();
    expect(() =>
      ganttBar({ code: "WP", title: { uk: "", en: "" }, lead: "", startMonth: 1, endMonth: 30 }),
    ).toThrow();
  });
});
