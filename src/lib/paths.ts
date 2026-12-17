import { languages } from "./i18n";

export function langPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}
