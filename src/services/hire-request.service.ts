// src/services/hire-request.service.ts
import { api } from "@/lib/api";
import type {
  HireRequestsResponse,
  CreateHireRequestPayload,
  UpdateHireRequestPayload,
  HireRequest,
  LabourJobsResponse,
} from "@/types/hire-request";

export const hireRequestService = {
  // Get paginated hire requests
  getHireRequests: async (
    page = 1,
    status?: string
  ): Promise<HireRequestsResponse> => {
    const response = await api.get("/farmer/hire-requests", {
      params: { page, per_page: 10, ...(status && { status }) },
    });
    return response.data;
  },

  // Add new hire request
  addHireRequest: async (
    data: CreateHireRequestPayload
  ): Promise<{ message: string; hire_request: HireRequest }> => {
    const response = await api.post("/farmer/hire-requests", data);
    return response.data;
  },

  // Update hire request (status change / edit)
  updateHireRequest: async (
    id: number,
    data: UpdateHireRequestPayload
  ): Promise<{ message: string; hire_request: HireRequest }> => {
    const response = await api.put(`/farmer/hire-requests/${id}`, data);
    return response.data;
  },

  // Delete hire request
  deleteHireRequest: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/farmer/hire-requests/${id}`);
    return response.data;
  },

  getHireRequest: async (id: number): Promise<{ data: any }> => {
    const response = await api.get(`/farmer/hire-requests/${id}`);
    return response.data;
  },


  // Labour: Get open jobs
  getLabourJobs: async (page = 1, search?: string): Promise<LabourJobsResponse> => {
    const response = await api.get("/labour/jobs", {
      params: { page, per_page: 20, ...(search && { search }) },
    });
    return response.data;
  },


};
