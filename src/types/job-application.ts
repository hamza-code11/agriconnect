// src/types/job-application.ts
export type ApplicationType = "apply" | "offer";
export type ApplicationStatus = "pending" | "accepted" | "rejected";

export type JobApplication = {
  id: number;
  type: ApplicationType;
  offered_amount: string | null;
  message: string | null;
  status: ApplicationStatus;
  created_at: string;
  labour: {
    id: number;
    name: string;
    phone: string;
    email: string;
    avatar: string | null;
  };
};

