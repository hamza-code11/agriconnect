// src/types/hire-request.ts

export type HireRequestStatus = "open" | "closed" | "completed" | "cancelled";
export type PaymentType = "fixed" | "per_day" | "per_hour";

export type HireRequest = {
  id: number;
  title: string;
  description: string;
  skills: string[];
  start_date: string;      // "20 Dec 2025"
  end_date: string | null; // "25 Dec 2025"
  work_start_time: string; // "08:00"
  work_end_time: string;   // "17:00"
  budget_amount: string;
  payment_type: PaymentType;
  status: HireRequestStatus;
  accept_offers: boolean;
  location: string | null;
  applications_count?: number;
  created_at: string;
};

export type HireRequestsResponse = {
  data: HireRequest[];
  current_page: number;
  last_page: number;
  total: number;
};

export type CreateHireRequestPayload = {
  title: string;
  description: string;
  skills: string[];
  start_date: string;           // "YYYY-MM-DD"
  end_date?: string | null;     // "YYYY-MM-DD"
  work_start_time: string;      // "HH:MM" (24-hour)
  work_end_time: string;        // "HH:MM" (24-hour)
  budget_amount: string;
  payment_type: PaymentType;
  accept_offers?: boolean;
  location?: string | null;
};

export type UpdateHireRequestPayload = {
  title?: string;
  description?: string;
  skills?: string[];
  start_date?: string;
  end_date?: string | null;
  work_start_time?: string;
  work_end_time?: string;
  budget_amount?: string;
  payment_type?: PaymentType;
  accept_offers?: boolean; 
  status?: HireRequestStatus;
  location?: string | null;
};





// Labour view ke liye (farmer info ke sath)
export type LabourJob = {
  id: number;
  title: string;
  description: string;
  skills: string[];
  start_date: string;
  end_date: string | null;
  work_start_time: string;
  work_end_time: string;
  budget_amount: string;
  payment_type: PaymentType;
  accept_offers: boolean;
  location: string | null;
  created_at: string;
  farmer: {
    id: number;
    name: string;
    phone: string;
    avatar: string | null;
    location: string | null;
  };
};

export type LabourJobsResponse = {
  data: LabourJob[];
  current_page: number;
  last_page: number;
  total: number;
};


