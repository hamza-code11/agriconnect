// src/services/farmer-crop.service.ts
import { api } from "@/lib/api";
import type { 
  FarmerCropsResponse, 
  CreateCropPayload, 
  UpdateCropPayload,
  FarmerCrop 
} from "@/types/farmer-crop";

export const farmerCropService = {
  // Get paginated crops
  getCrops: async (page = 1, status?: string): Promise<FarmerCropsResponse> => {
    const response = await api.get("/farmer/crops", {
      params: { 
        page, 
        per_page: 10,
        ...(status && { status }) 
      },
    });
    return response.data;
  },

  // Add new crop (With Image)
  addCrop: async (data: CreateCropPayload): Promise<{ message: string; crop: FarmerCrop }> => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("crop_type", data.crop_type);
    formData.append("sowing_date", data.sowing_date);
    
    if (data.expected_harvest_date) {
      formData.append("expected_harvest_date", data.expected_harvest_date);
    }
    
    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `crop.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const response = await api.post("/farmer/crops", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Update crop details
  updateCrop: async (id: number, data: UpdateCropPayload): Promise<{ message: string; crop: FarmerCrop }> => {
    const formData = new FormData();
    formData.append("_method", "PUT"); // Laravel mein PUT request trick

    if (data.name) formData.append("name", data.name);
    if (data.crop_type) formData.append("crop_type", data.crop_type);
    if (data.sowing_date) formData.append("sowing_date", data.sowing_date);
    if (data.expected_harvest_date) formData.append("expected_harvest_date", data.expected_harvest_date);
    if (data.status) formData.append("status", data.status); // Manual Status

    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `crop.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const response = await api.post(`/farmer/crops/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Delete crop
  deleteCrop: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/farmer/crops/${id}`);
    return response.data;
  },
};
