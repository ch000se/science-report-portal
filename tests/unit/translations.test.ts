import { describe, expect, it } from "vitest";
import { events } from "../../src/data/events";
import { kpis } from "../../src/data/kpi";
import { news } from "../../src/data/news";
import { project, team } from "../../src/data/project";
import { deliverables, workPackages } from "../../src/data/workpackages";
import { languages } from "../../src/lib/i18n";
import {
  eventTypeLabel,
  indexingLabel,
  kpiStatusLabel,
  reportStatusLabel,
  reportTypeLabel,
  statusLabel,
  typeLabel,
} from "../../src/lib/labels";
import { navItems } from "../../src/lib/nav";

function missing(value: unknown, path: string, out: string[]): string[] {
  if (Array.isArray(value)) {
    value.forEach((v, i) => missing(v, `${path}[${i}]`, out));
  } else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if ("uk" in record && "en" in record) {
      for (const lang of languages) {
        if (typeof record[lang] !== "string" || !(record[lang] as string).trim()) {
          out.push(`${path}.${lang}`);
        }
      }
    } else {
      for (const [k, v] of Object.entries(record)) missing(v, `${path}.${k}`, out);
    }
  }
  return out;
}

describe("translations", () => {
  it("publishes Ukrainian and English", () => {
    expect(languages).toEqual(["uk", "en"]);
  });

  it("has every localized text in both languages", () => {
    const sources = {
      project,
      team,
      news,
      workPackages,
      deliverables,
      events,
      kpis,
      kpiStatusLabel,
      navItems,
      statusLabel,
      typeLabel,
      indexingLabel,
      eventTypeLabel,
      reportTypeLabel,
      reportStatusLabel,
    };
    expect(missing(sources, "data", [])).toEqual([]);
  });
});
