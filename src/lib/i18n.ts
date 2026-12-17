import type { Lang, Localized } from "../data/types";

export const languages: Lang[] = ["uk", "en"];

export const defaultLang: Lang = "uk";

const dict = {
  siteName: { uk: "Портал звітності RELIABLE-SW", en: "RELIABLE-SW Reporting Portal" },
  navHome: { uk: "Проєкт", en: "Project" },
  navTeam: { uk: "Команда", en: "Team" },
  navNews: { uk: "Новини", en: "News" },
  navAdmin: { uk: "Адміністрування", en: "Admin" },
  disclaimer: {
    uk: "Навчальний проєкт з дисципліни «Гнучкі методи розробки ПЗ». Дані умовні.",
    en: "Training project for the Agile Software Development course. All data is fictional.",
  },
  number: { uk: "Номер", en: "Number" },
  funder: { uk: "Грантодавець", en: "Funder" },
  program: { uk: "Програма", en: "Programme" },
  period: { uk: "Терміни", en: "Duration" },
  budget: { uk: "Бюджет", en: "Budget" },
  host: { uk: "Організація", en: "Host institution" },
  abstract: { uk: "Анотація", en: "Abstract" },
  goal: { uk: "Мета", en: "Goal" },
  tasks: { uk: "Завдання", en: "Objectives" },
  latestNews: { uk: "Останні новини", en: "Latest news" },
  allNews: { uk: "Усі новини", en: "All news" },
  orcid: { uk: "ORCID", en: "ORCID" },
  adminTitle: { uk: "Адміністрування контенту", en: "Content administration" },
} satisfies Record<string, Localized>;

export type DictKey = keyof typeof dict;

export function t(key: DictKey, lang: Lang): string {
  return dict[key][lang];
}

export function isLang(value: string | undefined): value is Lang {
  return value === "uk" || value === "en";
}

export function otherLang(lang: Lang): Lang {
  return lang === "uk" ? "en" : "uk";
}

export function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) {
    throw new Error(`Invalid date: ${iso}`);
  }
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(lang === "uk" ? "uk-UA" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function switchLangPath(pathname: string, base: string, target: Lang): string {
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const rest = pathname.startsWith(normalizedBase)
    ? pathname.slice(normalizedBase.length)
    : pathname;
  const parts = rest.split("/").filter(Boolean);
  if (parts.length > 0 && isLang(parts[0])) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }
  return `${normalizedBase}${parts.join("/")}/`;
}

export function formatMoney(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "uk" ? "uk-UA" : "en-GB", {
    style: "currency",
    currency: "UAH",
    maximumFractionDigits: 0,
  }).format(amount);
}
