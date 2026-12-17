import { describe, expect, it } from "vitest";
import { formatDate, isLang, otherLang, switchLangPath, t, formatMoney } from "../../src/lib/i18n";

describe("i18n", () => {
  it("returns translations for both languages", () => {
    expect(t("navTeam", "uk")).toBe("Команда");
    expect(t("navTeam", "en")).toBe("Team");
  });

  it("detects supported languages", () => {
    expect(isLang("uk")).toBe(true);
    expect(isLang("en")).toBe(true);
    expect(isLang("de")).toBe(false);
    expect(isLang(undefined)).toBe(false);
  });

  it("toggles language", () => {
    expect(otherLang("uk")).toBe("en");
    expect(otherLang("en")).toBe("uk");
  });

  it("formats dates per locale", () => {
    expect(formatDate("2025-01-15", "en")).toBe("15 January 2025");
    expect(formatDate("2025-01-15", "uk")).toContain("2025");
  });

  it("rejects malformed dates", () => {
    expect(() => formatDate("2025-01", "uk")).toThrow();
  });

  it("switches language in a path", () => {
    const base = "/science-report-portal/";
    expect(switchLangPath("/science-report-portal/uk/team/", base, "en")).toBe(
      "/science-report-portal/en/team/",
    );
    expect(switchLangPath("/science-report-portal/", base, "en")).toBe(
      "/science-report-portal/en/",
    );
    expect(switchLangPath("/science-report-portal/en/", "/science-report-portal", "uk")).toBe(
      "/science-report-portal/uk/",
    );
  });

  it("formats the budget in hryvnias for both languages", () => {
    expect(formatMoney(2400000, "uk").replace(/\s/g, " ")).toBe("2 400 000 ₴");
    expect(formatMoney(2400000, "en").replace(/\s/g, " ")).toBe("UAH 2,400,000");
  });
});
