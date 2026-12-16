import { api } from "@/lib/api";
import type { LabourProfile, SaveLabourProfilePayload } from "@/types/labour-profile";

export const labourProfileService = {
  getProfile: async (): Promise<{ data: LabourProfile | null }> => {
    const response = await api.get("/labour/profile");
    return response.data;
  },

  saveProfile: async (
    data: SaveLabourProfilePayload
  ): Promise<{ message: string; data: LabourProfile }> => {
    const response = await api.post("/labour/profile", data);
    return response.data;
  },
};
