import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { events } from "../../src/data/events";
import { publications } from "../../src/data/publications";
import { reports } from "../../src/data/reports";
import { deliverables } from "../../src/data/workpackages";
import {
  escapeHtml,
  fileUrl,
  formatPeriod,
  periodReport,
  sortReports,
} from "../../src/lib/reports";

describe("reports", () => {
  it("formats a reporting period", () => {
    expect(formatPeriod("2025-01-01/2025-12-31", "uk")).toBe("1 січня 2025 р. – 31 грудня 2025 р.");
    expect(formatPeriod("2026-01-01/2026-06-30", "en")).toBe("1 January 2026 – 30 June 2026");
  });

  it("rejects malformed periods", () => {
    expect(() => formatPeriod("2025-01-01", "uk")).toThrow();
    expect(() => formatPeriod("2026-01-01/2025-01-01", "uk")).toThrow();
  });

  it("sorts reports from the latest period", () => {
    expect(sortReports(reports).map((r) => r.id)).toEqual(["r3", "r2", "r1"]);
  });

  it("builds file links under the site base", () => {
    expect(fileUrl("reports/interim-2025.pdf", "/science-report-portal")).toBe(
      "/science-report-portal/reports/interim-2025.pdf",
    );
    expect(() => fileUrl("../secret.pdf", "/")).toThrow();
  });

  it("every report file exists in public", () => {
    for (const r of reports) {
      if (r.file) expect(existsSync(`public/${r.file}`)).toBe(true);
    }
  });
});

describe("period report", () => {
  const input = { deliverables, publications, events };

  it("collects results of the first project year", () => {
    const r = periodReport("2025-01-01", "2025-12-31", input);
    expect(r.deliverables.map((d) => d.code)).toEqual([
      "D1.1",
      "D1.2",
      "D4.1",
      "D2.1",
      "D3.1",
      "D5.1",
    ]);
    expect(r.totals).toEqual({
      deliverablesDone: 6,
      deliverablesDue: 6,
      publications: 4,
      indexed: 2,
      events: 3,
      participants: 260,
    });
  });

  it("includes both period boundaries", () => {
    const r = periodReport("2025-12-31", "2025-12-31", input);
    expect(r.deliverables.map((d) => d.code)).toEqual(["D3.1", "D5.1"]);
  });

  it("returns empty sections for a period without activity", () => {
    const r = periodReport("2024-01-01", "2024-12-31", input);
    expect(r.totals.publications + r.totals.events + r.totals.deliverablesDue).toBe(0);
  });

  it("rejects invalid periods", () => {
    expect(() => periodReport("2026-01-01", "2025-01-01", input)).toThrow("invalid-period");
    expect(() => periodReport("2025-1-1", "2025-12-31", input)).toThrow("invalid-period");
  });

  it("escapes HTML", () => {
    expect(escapeHtml(`<b class="x">R&D's</b>`)).toBe(
      "&lt;b class=&quot;x&quot;&gt;R&amp;D&#39;s&lt;/b&gt;",
    );
  });
});
