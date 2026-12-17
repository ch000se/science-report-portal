import type {
  DeliverableStatus,
  Indexing,
  Localized,
  ProjectEvent,
  PublicationType,
  Report,
} from "../data/types";
import type { KpiStatus } from "./kpi";

export const statusLabel: Record<DeliverableStatus, Localized> = {
  done: { uk: "Виконано", en: "Done" },
  in_progress: { uk: "Виконується", en: "In progress" },
  planned: { uk: "Заплановано", en: "Planned" },
  delayed: { uk: "Затримується", en: "Delayed" },
};

export const typeLabel: Record<PublicationType, Localized> = {
  article: { uk: "Стаття", en: "Article" },
  conference: { uk: "Доповідь на конференції", en: "Conference paper" },
  monograph: { uk: "Монографія", en: "Monograph" },
  thesis: { uk: "Тези доповіді", en: "Abstract" },
};

export const indexingLabel: Record<Indexing, Localized> = {
  scopus: { uk: "Scopus", en: "Scopus" },
  wos: { uk: "Web of Science", en: "Web of Science" },
  fahove: { uk: "Фахове видання (кат. Б)", en: "Ukrainian professional journal" },
  none: { uk: "Без індексації", en: "Not indexed" },
};

export const eventTypeLabel: Record<ProjectEvent["type"], Localized> = {
  conference: { uk: "Конференція", en: "Conference" },
  seminar: { uk: "Семінар", en: "Seminar" },
  workshop: { uk: "Воркшоп", en: "Workshop" },
  school: { uk: "Наукова школа", en: "School" },
};

export const reportTypeLabel: Record<Report["type"], Localized> = {
  interim: { uk: "Проміжний", en: "Interim" },
  final: { uk: "Заключний", en: "Final" },
};

export const reportStatusLabel: Record<Report["status"], Localized> = {
  accepted: { uk: "Прийнято", en: "Accepted" },
  submitted: { uk: "Подано", en: "Submitted" },
  draft: { uk: "Чернетка", en: "Draft" },
};

export const reportStatusClass: Record<Report["status"], string> = {
  accepted: "done",
  submitted: "in_progress",
  draft: "",
};

export const kpiStatusLabel: Record<KpiStatus, Localized> = {
  achieved: { uk: "Досягнуто", en: "Achieved" },
  on_track: { uk: "За планом", en: "On track" },
  behind: { uk: "Відставання", en: "Behind" },
};

export const kpiStatusClass: Record<KpiStatus, string> = {
  achieved: "done",
  on_track: "in_progress",
  behind: "delayed",
};
