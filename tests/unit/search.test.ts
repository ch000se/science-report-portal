import { describe, expect, it } from "vitest";
import { normalize, search, type SearchEntry } from "../../src/lib/search";

const entries: SearchEntry[] = [
  { kind: "pub", title: "Hybrid failure forecasting", text: "O. Koval, A. Melnyk", url: "/a" },
  {
    kind: "news",
    title: "Наукова школа",
    text: "Прогнозування відмов для молодих вчених",
    url: "/b",
  },
  { kind: "event", title: "Семінар", text: "Комп’ютерні науки, ЗУНУ", url: "/c" },
];

describe("search", () => {
  it("normalizes case, spaces and apostrophes", () => {
    expect(normalize("  Комп’ютерні   НАУКИ ")).toBe("комп'ютерні науки");
    expect(normalize("Комп'ютерні")).toBe(normalize("Компʼютерні"));
  });

  it("keeps Ukrainian letters й and ї intact", () => {
    expect(normalize("Їжак й")).toBe("їжак й");
  });

  it("requires every term and ranks title matches first", () => {
    expect(search(entries, "прогнозування").map((e) => e.url)).toEqual(["/b"]);
    expect(search(entries, "koval forecasting").map((e) => e.url)).toEqual(["/a"]);
    expect(search(entries, "koval школа")).toEqual([]);
  });

  it("finds text with a different apostrophe", () => {
    expect(search(entries, "комп'ютерні").map((e) => e.url)).toEqual(["/c"]);
  });

  it("ignores too short queries and respects the limit", () => {
    expect(search(entries, "a")).toEqual([]);
    expect(search(entries, "о", 1)).toEqual([]);
    expect(search([...entries, ...entries], "семінар", 1)).toHaveLength(1);
  });
});
