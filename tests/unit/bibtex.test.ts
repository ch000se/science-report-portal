import { describe, expect, it } from "vitest";
import { publications } from "../../src/data/publications";
import type { Publication } from "../../src/data/types";
import { citationKey, escapeBibtex, toBibtex, toBibtexFile } from "../../src/lib/bibtex";

const article: Publication = {
  id: "p1",
  title: "Reliability & {growth} models",
  authors: ["A. Melnyk", "O. Koval"],
  venue: "Journal of Testing",
  year: 2025,
  date: "2025-05-12",
  doi: "10.5555/srp.2025.001",
  type: "article",
  indexing: ["scopus"],
};

describe("bibtex", () => {
  it("escapes special characters", () => {
    expect(escapeBibtex("R&D {x} 50% #1 a_b")).toBe("R\\&D \\{x\\} 50\\% \\#1 a\\_b");
  });

  it("builds a citation key with transliteration", () => {
    expect(citationKey(article)).toBe("melnyk2025p1");
    expect(citationKey({ ...article, authors: ["І. Савчук"], id: "p2" })).toBe("savchuk2025p2");
    expect(citationKey({ ...article, authors: [] })).toBe("anon2025p1");
  });

  it("formats an article", () => {
    expect(toBibtex(article)).toBe(
      [
        "@article{melnyk2025p1,",
        "  author = {A. Melnyk and O. Koval},",
        "  title = {Reliability \\& \\{growth\\} models},",
        "  journal = {Journal of Testing},",
        "  year = {2025},",
        "  doi = {10.5555/srp.2025.001}",
        "}",
      ].join("\n"),
    );
  });

  it("uses booktitle for conferences and publisher for monographs", () => {
    expect(toBibtex({ ...article, type: "conference" })).toMatch(
      /^@inproceedings\{[\s\S]*booktitle = /,
    );
    const book = toBibtex({ ...article, type: "monograph", doi: undefined });
    expect(book).toMatch(/^@book\{[\s\S]*publisher = /);
    expect(book).not.toContain("doi");
  });

  it("exports all publications with unique keys", () => {
    const file = toBibtexFile(publications);
    const keys = [...file.matchAll(/^@\w+\{([^,]+),/gm)].map((m) => m[1]);
    expect(keys).toHaveLength(publications.length);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
