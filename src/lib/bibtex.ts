import type { Publication } from "../data/types";

const entryType: Record<Publication["type"], string> = {
  article: "article",
  conference: "inproceedings",
  thesis: "inproceedings",
  monograph: "book",
};

const venueField: Record<Publication["type"], string> = {
  article: "journal",
  conference: "booktitle",
  thesis: "booktitle",
  monograph: "publisher",
};

const translit: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "h",
  ґ: "g",
  д: "d",
  е: "e",
  є: "ie",
  ж: "zh",
  з: "z",
  и: "y",
  і: "i",
  ї: "i",
  й: "i",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ь: "",
  ю: "iu",
  я: "ia",
};

export function escapeBibtex(text: string): string {
  return text.replace(/\\/g, "\\textbackslash{}").replace(/([{}&%$#_])/g, "\\$1");
}

export function citationKey(p: Publication): string {
  const surname = (p.authors[0] ?? "anon").trim().split(/\s+/).pop() ?? "anon";
  const latin = [...surname.toLowerCase()]
    .map((c) => translit[c] ?? c)
    .join("")
    .replace(/[^a-z0-9]/g, "");
  return `${latin || "anon"}${p.year}${p.id}`;
}

export function toBibtex(p: Publication): string {
  const fields: [string, string][] = [
    ["author", p.authors.map((a) => a.trim()).join(" and ")],
    ["title", p.title],
    [venueField[p.type], p.venue],
    ["year", String(p.year)],
  ];
  if (p.doi) fields.push(["doi", p.doi]);
  const body = fields.map(([k, v]) => `  ${k} = {${escapeBibtex(v)}}`).join(",\n");
  return `@${entryType[p.type]}{${citationKey(p)},\n${body}\n}`;
}

export function toBibtexFile(items: Publication[]): string {
  return items.map(toBibtex).join("\n\n") + "\n";
}
