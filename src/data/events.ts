import type { ProjectEvent } from "./types";

export const events: ProjectEvent[] = [
  {
    id: "e1",
    title: { uk: "Стартовий семінар проєкту", en: "Project kick-off seminar" },
    type: "seminar",
    date: "2025-02-10",
    place: { uk: "ЗУНУ, Тернопіль", en: "WUNU, Ternopil" },
    participants: 24,
  },
  {
    id: "e2",
    title: {
      uk: "Міжнародна конференція DepSys 2025 (доповідь)",
      en: "DepSys 2025 International Conference (talk)",
    },
    type: "conference",
    date: "2025-09-18",
    place: { uk: "Варшава, Польща", en: "Warsaw, Poland" },
    participants: 180,
  },
  {
    id: "e3",
    title: {
      uk: "Воркшоп «Резервування програмних систем»",
      en: "Workshop “Software Redundancy”",
    },
    type: "workshop",
    date: "2025-11-27",
    place: { uk: "Онлайн (Microsoft Teams)", en: "Online (Microsoft Teams)" },
    participants: 56,
  },
  {
    id: "e4",
    title: {
      uk: "Наукова школа «Надійність ПЗ для критичної інфраструктури»",
      en: "Summer school “Software Reliability for Critical Infrastructure”",
    },
    type: "school",
    date: "2026-05-15",
    place: { uk: "ЗУНУ, Тернопіль", en: "WUNU, Ternopil" },
    participants: 42,
  },
  {
    id: "e5",
    title: { uk: "Конференція ACIT 2026 (доповідь)", en: "ACIT 2026 Conference (talk)" },
    type: "conference",
    date: "2026-09-10",
    place: { uk: "Тернопіль", en: "Ternopil" },
    participants: 150,
  },
  {
    id: "e6",
    title: { uk: "Підсумковий семінар проєкту", en: "Final project seminar" },
    type: "seminar",
    date: "2026-12-22",
    place: { uk: "ЗУНУ, Тернопіль", en: "WUNU, Ternopil" },
    participants: 0,
  },
];
