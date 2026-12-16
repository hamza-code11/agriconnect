// src/types/farmer-crop.ts

export type CropStatus = "pending" | "processing" | "completed";

export type FarmerCrop = {
  id: number;
  user_id: number;
  name: string;
  crop_type: string;
  image: string | null;
  sowing_date: string;
  expected_harvest_date: string | null;
  status: CropStatus;
  created_at: string;
  updated_at: string;
};

export type FarmerCropsResponse = {
  data: FarmerCrop[];
  current_page: number;
  last_page: number;
  total: number;
};

export type CreateCropPayload = {
  name: string;
  crop_type: string;
  sowing_date: string; 
  expected_harvest_date?: string | null;
  image?: any; // File object
};

export type UpdateCropPayload = {
  name?: string;
  crop_type?: string;
  sowing_date?: string;
  expected_harvest_date?: string | null;
  status?: CropStatus; // Manual status update ke liye
  image?: any;
};
