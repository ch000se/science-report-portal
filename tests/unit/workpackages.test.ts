import { describe, expect, it } from "vitest";
import { deliverables, workPackages } from "../../src/data/workpackages";
import { deliverablesOf, ganttBar, overallProgress, wpProgress } from "../../src/lib/workpackages";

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

  it("computes work package completion from deliverables", () => {
    expect(wpProgress("WP1", deliverables)).toBe(100);
    expect(wpProgress("WP3", deliverables)).toBe(67);
    expect(wpProgress("WP5", deliverables)).toBe(50);
    expect(wpProgress("WP9", deliverables)).toBe(0);
  });

  it("computes overall completion", () => {
    expect(overallProgress(deliverables)).toBe(69);
    expect(overallProgress([])).toBe(0);
  });
});
