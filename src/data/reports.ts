import type { Report } from "./types";

export const reports: Report[] = [
  {
    id: "r1",
    type: "interim",
    period: "2025-01-01/2025-12-31",
    status: "accepted",
    submitted: "2025-12-22",
    file: "reports/interim-2025.pdf",
  },
  {
    id: "r2",
    type: "interim",
    period: "2026-01-01/2026-06-30",
    status: "submitted",
    submitted: "2026-07-10",
    file: "reports/interim-2026-h1.pdf",
  },
  {
    id: "r3",
    type: "final",
    period: "2025-01-01/2026-12-31",
    status: "draft",
  },
];
