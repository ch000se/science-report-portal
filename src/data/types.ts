export type Lang = "uk" | "en";

export type Localized = Record<Lang, string>;

export interface Project {
  acronym: string;
  title: Localized;
  number: Localized;
  funder: Localized;
  program: Localized;
  start: string;
  end: string;
  budget: number;
  host: Localized;
  abstract: Localized;
  goal: Localized;
  tasks: Localized[];
}

export interface TeamMember {
  id: string;
  name: Localized;
  role: Localized;
  degree: Localized;
  orcid: string;
  affiliation: Localized;
}

export type DeliverableStatus = "done" | "in_progress" | "planned" | "delayed";

export interface WorkPackage {
  code: string;
  title: Localized;
  lead: string;
  startMonth: number;
  endMonth: number;
}

export interface Deliverable {
  code: string;
  wp: string;
  title: Localized;
  due: string;
  status: DeliverableStatus;
}

export type PublicationType = "article" | "conference" | "monograph" | "thesis";
export type Indexing = "scopus" | "wos" | "fahove" | "none";

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  date: string;
  doi?: string;
  type: PublicationType;
  indexing: Indexing[];
}

export interface ProjectEvent {
  id: string;
  title: Localized;
  type: "conference" | "seminar" | "workshop" | "school";
  date: string;
  place: Localized;
  participants: number;
}

export interface Report {
  id: string;
  type: "interim" | "final";
  period: string;
  status: "submitted" | "accepted" | "draft";
  submitted?: string;
  file?: string;
}

export interface Kpi {
  id: string;
  name: Localized;
  unit: Localized;
  plan: number;
  fact: number;
}

export interface NewsItem {
  id: string;
  date: string;
  title: Localized;
  body: Localized;
}
