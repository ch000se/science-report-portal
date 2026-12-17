import { describe, expect, it } from "vitest";
import { kpis } from "../../src/data/kpi";
import { expectedPercent, kpiStatus, progressPercent, summarize } from "../../src/lib/kpi";

describe("kpi", () => {
  it("computes progress against the plan", () => {
    expect(progressPercent({ plan: 5, fact: 4 })).toBe(80);
    expect(progressPercent({ plan: 400, fact: 452 })).toBe(113);
    expect(() => progressPercent({ plan: 0, fact: 1 })).toThrow();
  });

  it("computes the expected share of the project period", () => {
    expect(expectedPercent("2025-01-01", "2026-12-31", "2024-06-01")).toBe(0);
    expect(expectedPercent("2025-01-01", "2026-12-31", "2026-01-01")).toBe(50);
    expect(expectedPercent("2025-01-01", "2026-12-31", "2027-03-01")).toBe(100);
    expect(() => expectedPercent("2026-01-01", "2025-01-01", "2025-06-01")).toThrow();
  });

  it("classifies indicators", () => {
    expect(kpiStatus({ plan: 2, fact: 2 }, 50)).toBe("achieved");
    expect(kpiStatus({ plan: 10, fact: 4 }, 50)).toBe("on_track");
    expect(kpiStatus({ plan: 10, fact: 3 }, 50)).toBe("behind");
  });

  it("summarizes indicators by status", () => {
    expect(
      summarize(
        [
          { plan: 1, fact: 1 },
          { plan: 10, fact: 9 },
          { plan: 10, fact: 1 },
        ],
        90,
      ),
    ).toEqual({ achieved: 1, on_track: 1, behind: 1 });
  });

  it("derives facts from the project data", () => {
    const byId = Object.fromEntries(kpis.map((k) => [k.id, k]));
    expect(byId.k1.fact).toBe(4);
    expect(byId.k3.fact).toBe(1);
    expect(byId.k5.fact).toBe(452);
    expect(byId.k6).toMatchObject({ plan: 13, fact: 9 });
  });
});
