import type { ReportTotalsByPerson } from "../models/ReportTotalsByPerson";
import { httpClient } from "./httpClient";

export const reportService = {
    async totalByPerson(): Promise<ReportTotalsByPerson>{
        const response = await httpClient.get<ReportTotalsByPerson>("/reports/totals-by-person");
        return response.data;
    }
}