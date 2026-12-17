const DOI_PATTERN = /^10\.\d{4,9}\/\S+$/;

export function normalizeDoi(input: string): string {
  return input
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .trim();
}

export function isValidDoi(input: string): boolean {
  return DOI_PATTERN.test(normalizeDoi(input));
}

export function doiUrl(doi: string): string {
  return `https://doi.org/${normalizeDoi(doi)}`;
}

export interface CrossrefWork {
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
}

interface CrossrefAuthor {
  given?: string;
  family?: string;
  name?: string;
}

interface CrossrefMessage {
  title?: string[];
  author?: CrossrefAuthor[];
  "container-title"?: string[];
  issued?: { "date-parts"?: number[][] };
  published?: { "date-parts"?: number[][] };
}

export function parseCrossref(message: CrossrefMessage): CrossrefWork {
  const authors = (message.author ?? [])
    .map((a) => a.name ?? [a.given, a.family].filter(Boolean).join(" "))
    .filter((name) => name.length > 0);
  const parts = message.issued?.["date-parts"]?.[0] ?? message.published?.["date-parts"]?.[0];
  return {
    title: message.title?.[0] ?? "",
    authors,
    year: parts?.[0] ?? null,
    venue: message["container-title"]?.[0] ?? "",
  };
}

export type FetchLike = (
  url: string,
) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

export async function fetchCrossref(doi: string, fetcher: FetchLike): Promise<CrossrefWork | null> {
  const normalized = normalizeDoi(doi);
  if (!isValidDoi(normalized)) {
    throw new Error("invalid-doi");
  }
  const response = await fetcher(
    `https://api.crossref.org/works/${encodeURIComponent(normalized)}`,
  );
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`crossref-${response.status}`);
  }
  const body = (await response.json()) as { message: CrossrefMessage };
  return parseCrossref(body.message);
}
