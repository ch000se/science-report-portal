import type { Lang, Report } from "../data/types";
import { formatDate } from "./i18n";

export function formatPeriod(period: string, lang: Lang): string {
  const [from, to] = period.split("/");
  if (!from || !to || from > to) {
    throw new Error(`Invalid period: ${period}`);
  }
  return `${formatDate(from, lang)} – ${formatDate(to, lang)}`;
}

export function sortReports(items: Report[]): Report[] {
  return [...items].sort((a, b) => {
    const [aFrom, aTo] = a.period.split("/");
    const [bFrom, bTo] = b.period.split("/");
    return bTo.localeCompare(aTo) || bFrom.localeCompare(aFrom);
  });
}

export function fileUrl(file: string, base: string): string {
  if (!/^reports\/[a-z0-9-]+\.pdf$/.test(file)) {
    throw new Error(`Unsupported report file: ${file}`);
  }
  return `${base.replace(/\/?$/, "/")}${file}`;
}
