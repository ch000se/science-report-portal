import type { Localized } from "../data/types";

export interface NavItem {
  label: Localized;
  path: string;
}

export const navItems: NavItem[] = [
  { label: { uk: "Проєкт", en: "Project" }, path: "" },
  { label: { uk: "Команда", en: "Team" }, path: "team/" },
  { label: { uk: "Робочі пакети", en: "Work packages" }, path: "workpackages/" },
  { label: { uk: "Публікації", en: "Publications" }, path: "publications/" },
  { label: { uk: "Заходи", en: "Events" }, path: "events/" },
  { label: { uk: "Звіти", en: "Reports" }, path: "reports/" },
  { label: { uk: "Новини", en: "News" }, path: "news/" },
  { label: { uk: "Адміністрування", en: "Admin" }, path: "admin/" },
];
