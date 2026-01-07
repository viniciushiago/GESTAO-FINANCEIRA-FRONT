import type { OverallTotal } from "./OverallTotals";
import type { PersonTotals } from "./PersonTotals";

export interface ReportTotalsByPerson {
  persons: PersonTotals[];
  overallTotal: OverallTotal;
}