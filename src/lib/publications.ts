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
