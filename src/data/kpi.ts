import { events } from "./events";
import { publications } from "./publications";
import type { Kpi } from "./types";
import { deliverables } from "./workpackages";

const pcs = { uk: "шт.", en: "items" };
const people = { uk: "осіб", en: "people" };

export const kpis: Kpi[] = [
  {
    id: "k1",
    name: { uk: "Публікації у Scopus / Web of Science", en: "Scopus / Web of Science papers" },
    unit: pcs,
    plan: 5,
    fact: publications.filter((p) => p.indexing.some((i) => i === "scopus" || i === "wos")).length,
  },
  {
    id: "k2",
    name: {
      uk: "Статті у фахових виданнях України",
      en: "Papers in Ukrainian professional journals",
    },
    unit: pcs,
    plan: 3,
    fact: publications.filter((p) => p.indexing.includes("fahove")).length,
  },
  {
    id: "k3",
    name: { uk: "Монографії", en: "Monographs" },
    unit: pcs,
    plan: 1,
    fact: publications.filter((p) => p.type === "monograph").length,
  },
  {
    id: "k4",
    name: { uk: "Проведені наукові заходи", en: "Scientific events held" },
    unit: pcs,
    plan: 6,
    fact: events.filter((e) => e.participants > 0).length,
  },
  {
    id: "k5",
    name: { uk: "Учасники заходів", en: "Event participants" },
    unit: people,
    plan: 400,
    fact: events.reduce((sum, e) => sum + e.participants, 0),
  },
  {
    id: "k6",
    name: { uk: "Виконані результати робочих пакетів", en: "Deliverables completed" },
    unit: pcs,
    plan: deliverables.length,
    fact: deliverables.filter((d) => d.status === "done").length,
  },
  {
    id: "k7",
    name: {
      uk: "Залучені молоді вчені (до 35 років)",
      en: "Young researchers involved (under 35)",
    },
    unit: people,
    plan: 3,
    fact: 3,
  },
  {
    id: "k8",
    name: { uk: "Акти впровадження результатів", en: "Implementation certificates" },
    unit: pcs,
    plan: 2,
    fact: 1,
  },
];
