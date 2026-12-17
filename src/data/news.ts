import type { NewsItem } from "./types";

export const news: NewsItem[] = [
  {
    id: "n4",
    date: "2026-11-20",
    title: {
      uk: "Програмний прототип пройшов апробацію на водоканалі",
      en: "Software prototype validated at a water utility",
    },
    body: {
      uk: "Прототип системи прогнозування відмов протягом місяця працював у тестовому режимі на даних диспетчерської служби. Точність прогнозу склала 87 %.",
      en: "The failure forecasting prototype ran in test mode on dispatch data for a month. Forecast accuracy reached 87%.",
    },
  },
  {
    id: "n3",
    date: "2026-05-15",
    title: {
      uk: "Проведено наукову школу для молодих дослідників",
      en: "Summer school for young researchers held",
    },
    body: {
      uk: "У школі «Надійність ПЗ для критичної інфраструктури» взяли участь 42 студенти й аспіранти з п'яти університетів.",
      en: "42 students and PhD candidates from five universities attended the school “Software Reliability for Critical Infrastructure”.",
    },
  },
  {
    id: "n2",
    date: "2025-12-22",
    title: {
      uk: "Подано проміжний звіт за 2025 рік",
      en: "Interim report for 2025 submitted",
    },
    body: {
      uk: "Звіт охоплює результати робочих пакетів WP1 і WP2 та фінансову звітність першого року.",
      en: "The report covers the results of WP1 and WP2 and the financial statement for the first year.",
    },
  },
  {
    id: "n1",
    date: "2025-01-15",
    title: {
      uk: "Стартував проєкт RELIABLE-SW",
      en: "RELIABLE-SW project launched",
    },
    body: {
      uk: "Команда кафедри комп'ютерних наук ЗУНУ розпочала виконання дворічного проєкту з надійності програмних систем.",
      en: "The WUNU Computer Science team started a two-year project on software system reliability.",
    },
  },
];
