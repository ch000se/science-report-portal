import { describe, expect, it } from "vitest";
import { events } from "../../src/data/events";
import { isoToday, splitEvents, totalParticipants } from "../../src/lib/events";

describe("events", () => {
  it("splits events into upcoming (soonest first) and past (latest first)", () => {
    const { upcoming, past } = splitEvents(events, "2026-09-10");
    expect(upcoming.map((e) => e.id)).toEqual(["e5", "e6"]);
    expect(past[0].id).toBe("e4");
    expect(past.at(-1)?.id).toBe("e1");
  });

  it("treats an event on the current day as upcoming", () => {
    expect(splitEvents(events, "2026-12-22").upcoming.map((e) => e.id)).toEqual(["e6"]);
  });

  it("sums participants", () => {
    expect(totalParticipants([])).toBe(0);
    expect(totalParticipants(events)).toBe(452);
  });

  it("formats today as ISO date", () => {
    expect(isoToday(new Date("2026-12-17T10:00:00Z"))).toBe("2026-12-17");
  });
});
