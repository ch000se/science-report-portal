import type { Deliverable, Lang, ProjectEvent, Publication, Report } from "../data/types";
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

export interface PeriodInput {
  deliverables: Deliverable[];
  publications: Publication[];
  events: ProjectEvent[];
}

export interface PeriodReport {
  from: string;
  to: string;
  deliverables: Deliverable[];
  publications: Publication[];
  events: ProjectEvent[];
  totals: {
    deliverablesDone: number;
    deliverablesDue: number;
    publications: number;
    indexed: number;
    events: number;
    participants: number;
  };
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function periodReport(from: string, to: string, input: PeriodInput): PeriodReport {
  if (!ISO.test(from) || !ISO.test(to) || from > to) {
    throw new Error("invalid-period");
  }
  const within = (date: string) => date >= from && date <= to;
  const deliverables = input.deliverables
    .filter((d) => within(d.due))
    .sort((a, b) => a.due.localeCompare(b.due));
  const publications = input.publications
    .filter((p) => within(p.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  const events = input.events
    .filter((e) => within(e.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  return {
    from,
    to,
    deliverables,
    publications,
    events,
    totals: {
      deliverablesDone: deliverables.filter((d) => d.status === "done").length,
      deliverablesDue: deliverables.length,
      publications: publications.length,
      indexed: publications.filter((p) => p.indexing.some((i) => i === "scopus" || i === "wos"))
        .length,
      events: events.length,
      participants: events.reduce((sum, e) => sum + e.participants, 0),
    },
  };
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
