import type { DeliverableStatus, Localized } from "../data/types";

export const statusLabel: Record<DeliverableStatus, Localized> = {
  done: { uk: "Виконано", en: "Done" },
  in_progress: { uk: "Виконується", en: "In progress" },
  planned: { uk: "Заплановано", en: "Planned" },
  delayed: { uk: "Затримується", en: "Delayed" },
};
