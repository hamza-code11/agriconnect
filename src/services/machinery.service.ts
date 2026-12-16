// src/services/machinery.service.ts
import { api } from "@/lib/api";
import type {
  CreateMachineryPayload,
  MachineriesResponse,
  Machinery,
  MachineryDetailsResponse,
  PublicMachinery,
  UpdateMachineryPayload,
  PublicMachineryDetailsResponse,
} from "@/types/machinery";

export const machineryService = {
  getMachineries: async (page = 1): Promise<MachineriesResponse> => {
    const response = await api.get("/machinery", {
      params: { page, per_page: 10 },
    });
    return response.data;
  },

  addMachinery: async (data: CreateMachineryPayload): Promise<{ message: string; machinery: Machinery }> => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("price_per_day", data.price_per_day);
    formData.append("location", data.location);

    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `machinery.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const response = await api.post("/machinery", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  updateMachinery: async (id: number, data: UpdateMachineryPayload): Promise<{ message: string; machinery: Machinery }> => {
    const formData = new FormData();
    formData.append("_method", "PUT");

    if (data.name) formData.append("name", data.name);
    if (data.price_per_day) formData.append("price_per_day", String(data.price_per_day));
    if (data.location) formData.append("location", data.location);

    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `machinery.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const response = await api.post(`/machinery/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  deleteMachinery: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/machinery/${id}`);
    return response.data;
  },

  // 🔥 New: Release booking (toggle OFF)
  releaseBooking: async (id: number): Promise<{ message: string }> => {
    const response = await api.post(`/machinery/${id}/release`);
    return response.data;
  },

  getPublicMachineries: async (search?: string): Promise<{ data: PublicMachinery[] }> => {
    const response = await api.get("/machinery/public", {
      params: { ...(search && { search }) },
    });
    return response.data;
  },

  getMachineryDetails: async (id: number): Promise<MachineryDetailsResponse> => {
    const response = await api.get(`/machinery/${id}`);
    return response.data;
  },

  getPublicMachineryDetails: async (id: number): Promise<PublicMachineryDetailsResponse> => {
    const response = await api.get(`/machinery/public/${id}`);
    return response.data;
  },


};

