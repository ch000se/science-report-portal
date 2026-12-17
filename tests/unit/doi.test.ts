import { describe, expect, it } from "vitest";
import { doiUrl, isValidDoi, normalizeDoi } from "../../src/lib/doi";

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
