// src/services/job-application.service.ts
import { api } from "@/lib/api";
import type { JobApplication } from "@/types/job-application";

export const jobApplicationService = {
    // src/services/job-application.service.ts
    createApplication: async (data: any) => {
        console.log("📤 POST /job-applications with:", JSON.stringify(data));
        try {
            const response = await api.post("/job-applications", data);
            console.log("✅ Success:", response.status, response.data);
            return response.data;
        } catch (error: any) {
            console.log("❌ Error status:", error.response?.status);
            console.log("❌ Error data:", JSON.stringify(error.response?.data));
            console.log("❌ Error message:", error.message);
            throw error;
        }
    },

    // Farmer: Get applications for a job
    getJobApplications: async (hireRequestId: number): Promise<{ data: JobApplication[] }> => {
        const response = await api.get(`/farmer/hire-requests/${hireRequestId}/applications`);
        return response.data;
    },

    // Farmer: Accept/Reject
    updateApplicationStatus: async (id: number, status: "accepted" | "rejected"): Promise<{ message: string }> => {
        const response = await api.patch(`/job-applications/${id}/status`, { status });
        return response.data;
    },

    // Labour: Get own applications
    getLabourApplications: async (): Promise<{ data: any[] }> => {
        const response = await api.get("/labour/applications");
        return response.data;
    },
};
