// src/types/report.ts

export type ReportType = "app_issue" | "user_issue" | "admin_issue" | "other";
export type ReportStatus = "pending" | "reviewing" | "resolved" | "rejected";

// ============================================
// Admin side
// ============================================
export type ReportUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  role: string;
};

export type ReportItem = {
  id: number;
  type: ReportType;
  subject: string;
  description: string;
  images: string[];
  voices: string[];
  status: ReportStatus;
  admin_response: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
  user: ReportUser;
};

export type ReportsResponse = {
  data: ReportItem[];
  current_page: number;
  last_page: number;
  total: number;
  pending_count: number;
  reviewing_count: number;
  resolved_count: number;
  rejected_count: number;
  app_issue_count: number;
  user_issue_count: number;
  admin_issue_count: number;
  other_count: number;
};

export type ReportDetailResponse = {
  data: ReportItem;
};

// ============================================
// User side (my reports)
// ============================================
export type MyReport = {
  id: number;
  type: ReportType;
  subject: string;
  description: string;
  images: string[];
  voices: string[];
  status: ReportStatus;
  admin_response: string | null;
  reviewed_at: string | null;
  created_at: string;
};

export type MyReportsResponse = {
  data: MyReport[];
};

export type MyReportDetailResponse = {
  data: MyReport;
};
