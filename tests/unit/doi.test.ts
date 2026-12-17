import { describe, expect, it } from "vitest";
import { doiUrl, fetchCrossref, isValidDoi, normalizeDoi, parseCrossref } from "../../src/lib/doi";

describe("doi", () => {
  it("normalizes URL and prefix forms", () => {
    expect(normalizeDoi(" https://doi.org/10.1000/xyz123 ")).toBe("10.1000/xyz123");
    expect(normalizeDoi("http://dx.doi.org/10.1000/xyz123")).toBe("10.1000/xyz123");
    expect(normalizeDoi("doi: 10.1000/xyz123")).toBe("10.1000/xyz123");
  });

  it("validates DOI syntax", () => {
    expect(isValidDoi("10.1000/xyz123")).toBe(true);
    expect(isValidDoi("https://doi.org/10.5555/srp.2025.001")).toBe(true);
    expect(isValidDoi("11.1000/xyz")).toBe(false);
    expect(isValidDoi("10.12/xyz")).toBe(false);
    expect(isValidDoi("10.1000/")).toBe(false);
    expect(isValidDoi("")).toBe(false);
  });

  it("builds a resolver link", () => {
    expect(doiUrl("doi:10.1000/abc")).toBe("https://doi.org/10.1000/abc");
  });
});

describe("crossref", () => {
  const message = {
    title: ["Software reliability"],
    author: [{ given: "Olena", family: "Koval" }, { name: "SRP Consortium" }],
    "container-title": ["Journal of Testing"],
    issued: { "date-parts": [[2025, 5, 12]] },
  };

  it("parses a Crossref work", () => {
    expect(parseCrossref(message)).toEqual({
      title: "Software reliability",
      authors: ["Olena Koval", "SRP Consortium"],
      year: 2025,
      venue: "Journal of Testing",
    });
  });

  it("handles missing fields", () => {
    expect(parseCrossref({})).toEqual({ title: "", authors: [], year: null, venue: "" });
  });

  it("fetches and parses a work", async () => {
    const urls: string[] = [];
    const work = await fetchCrossref("https://doi.org/10.1000/abc", async (url) => {
      urls.push(url);
      return { ok: true, status: 200, json: async () => ({ message }) };
    });
    expect(urls[0]).toBe("https://api.crossref.org/works/10.1000%2Fabc");
    expect(work?.title).toBe("Software reliability");
  });

  it("returns null for unknown DOI and throws on errors", async () => {
    const notFound = async () => ({ ok: false, status: 404, json: async () => ({}) });
    const failing = async () => ({ ok: false, status: 503, json: async () => ({}) });
    expect(await fetchCrossref("10.1000/none", notFound)).toBeNull();
    await expect(fetchCrossref("10.1000/x", failing)).rejects.toThrow("crossref-503");
    await expect(fetchCrossref("bad", failing)).rejects.toThrow("invalid-doi");
  });
});
