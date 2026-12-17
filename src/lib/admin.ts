import type { Localized } from "../data/types";

export const repo = "ch000se/science-report-portal";

export interface Role {
  name: Localized;
  permission: "Admin" | "Maintain" | "Write" | "Read";
  can: Localized;
}

export const roles: Role[] = [
  {
    name: { uk: "Адміністратор", en: "Administrator" },
    permission: "Admin",
    can: {
      uk: "Керує учасниками, налаштуваннями та захистом гілки main",
      en: "Manages members, settings and main branch protection",
    },
  },
  {
    name: { uk: "Керівник проєкту", en: "Project lead" },
    permission: "Maintain",
    can: {
      uk: "Редагує весь контент, приймає зміни виконавців",
      en: "Edits all content and approves researchers' changes",
    },
  },
  {
    name: { uk: "Виконавець", en: "Researcher" },
    permission: "Write",
    can: {
      uk: "Пропонує зміни (новини, публікації, заходи) через pull request",
      en: "Proposes changes (news, publications, events) via pull request",
    },
  },
];

export interface ContentFile {
  title: Localized;
  path: string;
}

export const contentFiles: ContentFile[] = [
  { title: { uk: "Паспорт і команда", en: "Passport and team" }, path: "src/data/project.ts" },
  { title: { uk: "Новини", en: "News" }, path: "src/data/news.ts" },
  {
    title: { uk: "Робочі пакети і результати", en: "Work packages and deliverables" },
    path: "src/data/workpackages.ts",
  },
  { title: { uk: "Публікації", en: "Publications" }, path: "src/data/publications.ts" },
  { title: { uk: "Заходи", en: "Events" }, path: "src/data/events.ts" },
  { title: { uk: "Звіти", en: "Reports" }, path: "src/data/reports.ts" },
];

export function editUrl(path: string, branch = "main"): string {
  if (!/^src\/data\/[a-z-]+\.ts$/.test(path)) {
    throw new Error(`Unsupported content path: ${path}`);
  }
  return `https://github.com/${repo}/edit/${branch}/${path}`;
}
