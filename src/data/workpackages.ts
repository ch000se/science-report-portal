import type { Deliverable, WorkPackage } from "./types";

export const workPackages: WorkPackage[] = [
  {
    code: "WP1",
    title: {
      uk: "Аналіз моделей надійності ПЗ і даних про відмови",
      en: "Analysis of software reliability models and failure data",
    },
    lead: "m2",
    startMonth: 1,
    endMonth: 6,
  },
  {
    code: "WP2",
    title: {
      uk: "Гібридний метод прогнозування відмов з урахуванням резервування",
      en: "Hybrid failure forecasting method with redundancy",
    },
    lead: "m1",
    startMonth: 4,
    endMonth: 15,
  },
  {
    code: "WP3",
    title: {
      uk: "Інформаційна технологія та програмний прототип",
      en: "Information technology and software prototype",
    },
    lead: "m3",
    startMonth: 10,
    endMonth: 21,
  },
  {
    code: "WP4",
    title: {
      uk: "Апробація та поширення результатів",
      en: "Validation and dissemination",
    },
    lead: "m4",
    startMonth: 7,
    endMonth: 24,
  },
  {
    code: "WP5",
    title: { uk: "Управління проєктом", en: "Project management" },
    lead: "m1",
    startMonth: 1,
    endMonth: 24,
  },
];

export const deliverables: Deliverable[] = [
  {
    code: "D1.1",
    wp: "WP1",
    title: { uk: "Огляд моделей надійності ПЗ", en: "Review of software reliability models" },
    due: "2025-04-30",
    status: "done",
  },
  {
    code: "D1.2",
    wp: "WP1",
    title: {
      uk: "Набір даних про відмови програмних систем",
      en: "Software failure dataset",
    },
    due: "2025-06-30",
    status: "done",
  },
  {
    code: "D2.1",
    wp: "WP2",
    title: {
      uk: "Математична модель надійності з резервуванням",
      en: "Reliability model with redundancy",
    },
    due: "2025-09-30",
    status: "done",
  },
  {
    code: "D2.2",
    wp: "WP2",
    title: { uk: "Гібридний метод прогнозування відмов", en: "Hybrid failure forecasting method" },
    due: "2026-01-31",
    status: "done",
  },
  {
    code: "D2.3",
    wp: "WP2",
    title: { uk: "Звіт про експериментальну перевірку методу", en: "Method evaluation report" },
    due: "2026-03-31",
    status: "in_progress",
  },
  {
    code: "D3.1",
    wp: "WP3",
    title: { uk: "Архітектура інформаційної технології", en: "IT architecture" },
    due: "2025-12-31",
    status: "done",
  },
  {
    code: "D3.2",
    wp: "WP3",
    title: { uk: "Програмний прототип v1", en: "Software prototype v1" },
    due: "2026-06-30",
    status: "done",
  },
  {
    code: "D3.3",
    wp: "WP3",
    title: { uk: "Програмний прототип v2 з API", en: "Software prototype v2 with API" },
    due: "2026-09-30",
    status: "delayed",
  },
  {
    code: "D4.1",
    wp: "WP4",
    title: { uk: "План поширення результатів", en: "Dissemination plan" },
    due: "2025-07-31",
    status: "done",
  },
  {
    code: "D4.2",
    wp: "WP4",
    title: { uk: "Акт апробації на підприємстві", en: "Industrial validation certificate" },
    due: "2026-11-30",
    status: "in_progress",
  },
  {
    code: "D4.3",
    wp: "WP4",
    title: {
      uk: "Наукова школа для молодих дослідників",
      en: "Summer school for young researchers",
    },
    due: "2026-05-31",
    status: "done",
  },
  {
    code: "D5.1",
    wp: "WP5",
    title: { uk: "Проміжний звіт за 2025 рік", en: "Interim report 2025" },
    due: "2025-12-31",
    status: "done",
  },
  {
    code: "D5.2",
    wp: "WP5",
    title: { uk: "Заключний звіт", en: "Final report" },
    due: "2026-12-31",
    status: "planned",
  },
];
