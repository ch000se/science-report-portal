import { describe, expect, it } from "vitest";
import { contentFiles, editUrl, roles } from "../../src/lib/admin";

describe("admin", () => {
  it("defines the three project roles", () => {
    expect(roles.map((r) => r.permission)).toEqual(["Admin", "Maintain", "Write"]);
  });

  it("links content files to the GitHub editor", () => {
    expect(editUrl(contentFiles[0].path)).toBe(
      "https://github.com/ch000se/science-report-portal/edit/main/src/data/project.ts",
    );
  });
});
