import { describe, expect, it } from "vitest";
import { publications } from "../../src/data/publications";
import {
  type PublicationDraft,
  filterPublications,
  nextPublicationId,
  publicationSnippet,
  validateDraft,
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

describe("publication draft", () => {
  const draft: PublicationDraft = {
    title: "Software reliability with redundancy",
    authors: ["O. Koval", " ", "A. Melnyk "],
    venue: "Journal of Testing",
    year: 2026,
    date: "2026-03-01",
    doi: "10.1000/abc",
    type: "article",
    indexing: ["scopus"],
  };

  it("accepts a complete draft", () => {
    expect(validateDraft(draft)).toEqual([]);
  });

  it("reports every invalid field", () => {
    expect(
      validateDraft({
        ...draft,
        title: "abc",
        authors: [""],
        venue: " ",
        year: 2019,
        date: "2026-3-1",
        indexing: [],
      }),
    ).toEqual(["title", "authors", "venue", "year", "date", "indexing"]);
  });

  it("rejects a date outside the publication year", () => {
    expect(validateDraft({ ...draft, date: "2025-12-01" })).toEqual(["date"]);
  });

  it("generates the next id", () => {
    expect(nextPublicationId(publications)).toBe("p9");
    expect(nextPublicationId([])).toBe("p1");
  });

  it("builds a source snippet that evaluates to the draft", () => {
    const snippet = publicationSnippet("p9", draft);
    const value = new Function(`return ${snippet.trim().replace(/,$/, "")}`)();
    expect(value).toEqual({
      id: "p9",
      ...draft,
      authors: ["O. Koval", "A. Melnyk"],
    });
    expect(publicationSnippet("p9", { ...draft, doi: undefined })).not.toContain("doi:");
  });
});
