export interface SearchEntry {
  kind: string;
  title: string;
  text: string;
  url: string;
}

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/[’ʼ`']/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function search(entries: SearchEntry[], query: string, limit = 20): SearchEntry[] {
  const terms = normalize(query)
    .split(" ")
    .filter((t) => t.length >= 2);
  if (terms.length === 0) return [];
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of entries) {
    const title = normalize(entry.title);
    const body = normalize(entry.text);
    let score = 0;
    let all = true;
    for (const term of terms) {
      const inTitle = title.includes(term);
      const inBody = body.includes(term);
      if (!inTitle && !inBody) {
        all = false;
        break;
      }
      score += inTitle ? 3 : 1;
    }
    if (all) scored.push({ entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((s) => s.entry);
}
