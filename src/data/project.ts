import type { Project, TeamMember } from "./types";

export const project: Project = {
  acronym: "RELIABLE-SW",
  title: {
    uk: "Методи та інформаційна технологія забезпечення надійності програмних систем критичної інфраструктури",
    en: "Methods and Information Technology for Ensuring the Reliability of Critical Infrastructure Software Systems",
  },
  number: { uk: "2025.01/0142 (умовний)", en: "2025.01/0142 (fictional)" },
  funder: {
    uk: "Національний фонд досліджень України (навчальний сценарій)",
    en: "National Research Foundation of Ukraine (training scenario)",
  },
  program: {
    uk: "Конкурс «Передова наука в Україні»",
    en: "Call “Excellent Science in Ukraine”",
  },
  start: "2025-01-01",
  end: "2026-12-31",
  budget: 2400000,
  host: {
    uk: "Західноукраїнський національний університет, кафедра комп'ютерних наук",
    en: "West Ukrainian National University, Department of Computer Science",
  },
  abstract: {
    uk: "Проєкт спрямований на створення методів оцінювання та прогнозування надійності програмних систем, що керують об'єктами критичної інфраструктури, з урахуванням резервування, оновлень і кіберзагроз. Результатом є інформаційна технологія та програмний прототип, апробовані на даних енергетичних і водопровідних підприємств Тернопільської області.",
    en: "The project develops methods for assessing and forecasting the reliability of software systems that control critical infrastructure, taking into account redundancy, updates and cyber threats. The outcome is an information technology and a software prototype validated on data from energy and water utilities of the Ternopil region.",
  },
  goal: {
    uk: "Підвищити достовірність прогнозування відмов програмних систем критичної інфраструктури не менше ніж на 20 % порівняно з класичними моделями.",
    en: "Increase the accuracy of failure forecasting for critical infrastructure software by at least 20% compared with classical models.",
  },
  tasks: [
    {
      uk: "Проаналізувати моделі надійності програмного забезпечення та дані про відмови.",
      en: "Analyse software reliability models and failure data.",
    },
    {
      uk: "Розробити гібридний метод прогнозування відмов з урахуванням резервування.",
      en: "Develop a hybrid failure forecasting method that accounts for redundancy.",
    },
    {
      uk: "Створити інформаційну технологію та програмний прототип.",
      en: "Build an information technology and a software prototype.",
    },
    {
      uk: "Апробувати результати та поширити їх у науковій спільноті.",
      en: "Validate and disseminate the results in the research community.",
    },
  ],
};

export const team: TeamMember[] = [
  {
    id: "m1",
    name: { uk: "Олена Коваль", en: "Olena Koval" },
    role: { uk: "Керівник проєкту", en: "Principal investigator" },
    degree: { uk: "д.т.н., професор", en: "DSc, Professor" },
    orcid: "0000-0000-0000-0001",
    affiliation: { uk: "ЗУНУ, кафедра комп'ютерних наук", en: "WUNU, Dept. of Computer Science" },
  },
  {
    id: "m2",
    name: { uk: "Андрій Мельник", en: "Andrii Melnyk" },
    role: { uk: "Відповідальний виконавець", en: "Lead researcher" },
    degree: { uk: "к.т.н., доцент", en: "PhD, Associate Professor" },
    orcid: "0000-0000-0000-0002",
    affiliation: { uk: "ЗУНУ, кафедра комп'ютерних наук", en: "WUNU, Dept. of Computer Science" },
  },
  {
    id: "m3",
    name: { uk: "Ірина Савчук", en: "Iryna Savchuk" },
    role: { uk: "Виконавець", en: "Researcher" },
    degree: { uk: "к.т.н., старший викладач", en: "PhD, Senior Lecturer" },
    orcid: "0000-0000-0000-0003",
    affiliation: { uk: "ЗУНУ, кафедра комп'ютерних наук", en: "WUNU, Dept. of Computer Science" },
  },
  {
    id: "m4",
    name: { uk: "Тарас Бойко", en: "Taras Boiko" },
    role: { uk: "Виконавець", en: "Researcher" },
    degree: { uk: "аспірант", en: "PhD student" },
    orcid: "0000-0000-0000-0004",
    affiliation: { uk: "ЗУНУ, кафедра комп'ютерних наук", en: "WUNU, Dept. of Computer Science" },
  },
  {
    id: "m5",
    name: { uk: "Марія Гнатюк", en: "Mariia Hnatiuk" },
    role: { uk: "Виконавець", en: "Researcher" },
    degree: { uk: "магістрантка", en: "MSc student" },
    orcid: "0000-0000-0000-0005",
    affiliation: { uk: "ЗУНУ, кафедра комп'ютерних наук", en: "WUNU, Dept. of Computer Science" },
  },
];
