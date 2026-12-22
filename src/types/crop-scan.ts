// src/types/crop-scan.ts
export type ScanSeverity = "none" | "mild" | "moderate" | "severe" | "unknown";

export type ScanReport = {
  crop: string;
  crop_ur?: string;
  disease: string;
  disease_ur?: string;
  is_healthy: boolean;
  severity: ScanSeverity;
  confidence: number;

  description: string;
  description_ur?: string;

  symptoms: string[];
  symptoms_ur?: string[];

  treatment: string[];
  treatment_ur?: string[];

  prevention: string[];
  prevention_ur?: string[];

  is_fallback?: boolean;
};

export type CropScan = {
  id: number;
  image: string;
  prediction: string;
  confidence: number;
  crop_name: string | null;
  disease_name: string | null;
  is_healthy: boolean;
  severity: string;
  created_at: string;
};

export type CropScanDetail = CropScan & {
  details: ScanReport | null;
};

export type PredictResponse = {
  message: string;
  data: {
    id: number;
    image: string;
    created_at: string;
    report: ScanReport;
  };
};
