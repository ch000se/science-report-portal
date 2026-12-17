import { describe, expect, it } from "vitest";
import { contentFiles, editUrl, roles } from "../../src/lib/admin";

describe("admin", () => {
  it("builds GitHub edit links for content files", () => {
    expect(editUrl("src/data/news.ts")).toBe(
      "https://github.com/ch000se/science-report-portal/edit/main/src/data/news.ts",
    );
  });

  it("rejects paths outside the data folder", () => {
    expect(() => editUrl("../secrets.ts")).toThrow();
    expect(() => editUrl("src/lib/admin.ts")).toThrow();
  });

  it("defines the three project roles", () => {
    expect(roles.map((r) => r.permission)).toEqual(["Admin", "Maintain", "Write"]);
  });

  it("every content file has a valid edit link", () => {
    for (const f of contentFiles) {
      expect(() => editUrl(f.path)).not.toThrow();
    }
  });
});
