import type {
  DeliverableStatus,
  Indexing,
  Localized,
  ProjectEvent,
  PublicationType,
} from "../data/types";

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
