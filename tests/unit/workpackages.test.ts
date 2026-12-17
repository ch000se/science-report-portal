import { describe, expect, it } from "vitest";
import { deliverables, workPackages } from "../../src/data/workpackages";
import { deliverablesOf } from "../../src/lib/workpackages";

describe("work packages", () => {
  it("returns deliverables of a work package sorted by code", () => {
    expect(deliverablesOf("WP2", deliverables).map((d) => d.code)).toEqual([
      "D2.1",
      "D2.2",
      "D2.3",
    ]);
  });

  it("every deliverable belongs to an existing work package", () => {
    const codes = new Set(workPackages.map((w) => w.code));
    for (const d of deliverables) expect(codes.has(d.wp)).toBe(true);
  });
});
