import { describe, expect, it } from "vitest";
import { publications } from "../../src/data/publications";
import {
  filterPublications,
  filterToQuery,
  parseFilter,
  publicationYears,
} from "../../src/lib/publications";

describe("publications", () => {
  it("returns all publications newest first without filters", () => {
    const result = filterPublications(publications, {});
    expect(result).toHaveLength(publications.length);
    expect(result[0].date >= result[result.length - 1].date).toBe(true);
  });

  it("filters by year, type and indexing together", () => {
    const result = filterPublications(publications, {
      year: 2025,
      type: "conference",
      indexing: "scopus",
    });
    expect(result.map((p) => p.id)).toEqual(["p3"]);
  });

  it("lists years in descending order", () => {
    expect(publicationYears(publications)).toEqual([2026, 2025]);
  });

  it("parses and ignores invalid query values", () => {
    expect(parseFilter(new URLSearchParams("year=2025&type=article&indexing=wos"))).toEqual({
      year: 2025,
      type: "article",
      indexing: "wos",
    });
    expect(parseFilter(new URLSearchParams("year=abc&type=blog&indexing=x"))).toEqual({});
  });

  it("round-trips a filter through the query string", () => {
    const filter = { year: 2026, indexing: "scopus" as const };
    expect(filterToQuery(filter)).toBe("?year=2026&indexing=scopus");
    expect(parseFilter(new URLSearchParams(filterToQuery(filter)))).toEqual(filter);
    expect(filterToQuery({})).toBe("");
  });
});
