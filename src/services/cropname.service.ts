// src/services/cropname.service.ts
import { api } from "@/lib/api";
import type { Cropname } from "@/types/cropname";

export const cropnameService = {
  getAllForDropdown: async (): Promise<{ data: Cropname[] }> => {
    const response = await api.get("/crops/all");
    return response.data;
  },
};
