import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { reports } from "../../src/data/reports";
import { fileUrl, formatPeriod, sortReports } from "../../src/lib/reports";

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
