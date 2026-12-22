// src/services/ai-scan.service.ts
import { api } from "@/lib/api";
import type { CropScan, CropScanDetail, PredictResponse } from "@/types/crop-scan";

export const aiScanService = {
  predict: async (image: {
    uri: string;
    fileName?: string;
    mimeType?: string;
  }): Promise<PredictResponse> => {
    const formData = new FormData();

    const name = image.fileName || `scan.${image.uri.split(".").pop() || "jpg"}`;
    const type = image.mimeType || "image/jpeg";

    formData.append("image", {
      uri: image.uri,
      name,
      type,
    } as any);

    const res = await api.post("/ai/predict", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  },

  getHistory: async (): Promise<{ data: CropScan[] }> => {
    const res = await api.get("/ai/scans");
    return res.data;
  },

  getDetail: async (id: number): Promise<{ data: CropScanDetail }> => {
    const res = await api.get(`/ai/scans/${id}`);
    return res.data;
  },
};
