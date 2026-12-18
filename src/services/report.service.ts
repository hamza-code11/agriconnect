// src/services/report.service.ts
import { api } from "@/lib/api";
import type {
  MyReport,
  ReportsResponse,
  ReportDetailResponse,
  ReportStatus,
} from "@/types/report";

// ===== User side =====
export const userReportService = {
  getMyReports: async (): Promise<{ data: MyReport[] }> => {
    const res = await api.get("/reports");
    return res.data;
  },

  getMyReport: async (id: string): Promise<{ data: MyReport }> => {
    const res = await api.get(`/reports/${id}`);
    return res.data;
  },
};

// ===== Admin side =====
export const reportService = {
  getReports: async (params: {
    page?: number;
    per_page?: number;
    search?: string;
    status?: string;
    type?: string;
    role?: string;
  }): Promise<ReportsResponse> => {
    const res = await api.get("/admin/reports", { params });
    return res.data;
  },

  getReport: async (id: string): Promise<ReportDetailResponse> => {
    const res = await api.get(`/admin/reports/${id}`);
    return res.data;
  },

  updateReportStatus: async (
    id: string,
    data: { status: ReportStatus; admin_response?: string }
  ): Promise<{ message: string }> => {
    const res = await api.patch(`/admin/reports/${id}/status`, data);
    return res.data;
  },

  deleteReport: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/admin/reports/${id}`);
    return res.data;
  },
};
