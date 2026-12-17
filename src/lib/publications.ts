import type { Indexing, Publication, PublicationType } from "../data/types";

export const publicationTypes: PublicationType[] = ["article", "conference", "monograph", "thesis"];
export const indexings: Indexing[] = ["scopus", "wos", "fahove", "none"];

export interface PublicationFilter {
  year?: number;
  type?: PublicationType;
  indexing?: Indexing;
}

type Filterable = Pick<Publication, "year" | "type" | "indexing">;

export function matchesFilter(p: Filterable, filter: PublicationFilter): boolean {
  return (
    (filter.year === undefined || p.year === filter.year) &&
    (filter.type === undefined || p.type === filter.type) &&
    (filter.indexing === undefined || p.indexing.includes(filter.indexing))
  );
}

export function filterPublications(items: Publication[], filter: PublicationFilter): Publication[] {
  return items.filter((p) => matchesFilter(p, filter)).sort((a, b) => b.date.localeCompare(a.date));
}

export function publicationYears(items: Publication[]): number[] {
  return [...new Set(items.map((p) => p.year))].sort((a, b) => b - a);
}

export function parseFilter(params: URLSearchParams): PublicationFilter {
  const filter: PublicationFilter = {};
  const year = Number(params.get("year"));
  if (params.get("year") && Number.isInteger(year)) filter.year = year;
  const type = params.get("type") as PublicationType;
  if (publicationTypes.includes(type)) filter.type = type;
  const indexing = params.get("indexing") as Indexing;
  if (indexings.includes(indexing)) filter.indexing = indexing;
  return filter;
}

export function filterToQuery(filter: PublicationFilter): string {
  const params = new URLSearchParams();
  if (filter.year !== undefined) params.set("year", String(filter.year));
  if (filter.type) params.set("type", filter.type);
  if (filter.indexing) params.set("indexing", filter.indexing);
  const query = params.toString();
  return query ? `?${query}` : "";
}

export interface PublicationDraft {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  date: string;
  doi?: string;
  type: PublicationType;
  indexing: Indexing[];
}

export function validateDraft(draft: PublicationDraft): string[] {
  const errors: string[] = [];
  if (draft.title.trim().length < 5) errors.push("title");
  if (draft.authors.filter((a) => a.trim()).length === 0) errors.push("authors");
  if (!draft.venue.trim()) errors.push("venue");
  if (!Number.isInteger(draft.year) || draft.year < 2025 || draft.year > 2026) errors.push("year");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date) || !draft.date.startsWith(String(draft.year))) {
    errors.push("date");
  }
  if (!publicationTypes.includes(draft.type)) errors.push("type");
  if (draft.indexing.length === 0) errors.push("indexing");
  return errors;
}

export function nextPublicationId(items: Pick<Publication, "id">[]): string {
  const max = items.reduce((m, p) => Math.max(m, Number(p.id.replace(/^p/, "")) || 0), 0);
  return `p${max + 1}`;
}

export function publicationSnippet(id: string, draft: PublicationDraft): string {
  const lines = [
    "  {",
    `    id: ${JSON.stringify(id)},`,
    `    title: ${JSON.stringify(draft.title.trim())},`,
    `    authors: ${JSON.stringify(draft.authors.map((a) => a.trim()).filter(Boolean))},`,
    `    venue: ${JSON.stringify(draft.venue.trim())},`,
    `    year: ${draft.year},`,
    `    date: ${JSON.stringify(draft.date)},`,
  ];
  if (draft.doi) lines.push(`    doi: ${JSON.stringify(draft.doi)},`);
  lines.push(`    type: ${JSON.stringify(draft.type)},`);
  lines.push(`    indexing: ${JSON.stringify(draft.indexing)},`);
  lines.push("  },");
  return lines.join("\n");
}
