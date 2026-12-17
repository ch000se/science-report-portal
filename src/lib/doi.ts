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
