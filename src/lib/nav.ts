import type { DictKey } from "./i18n";

export interface NavItem {
  key: DictKey;
  path: string;
}

export const navItems: NavItem[] = [
  { key: "navHome", path: "" },
  { key: "navTeam", path: "team/" },
  { key: "navNews", path: "news/" },
  { key: "navAdmin", path: "admin/" },
];
