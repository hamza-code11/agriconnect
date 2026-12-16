export type PriceType = "per_day" | "per_hour" | null;

export type LabourProfile = {
  id: number;
  skills: string[];
  about: string | null;
  location: string | null;
  work_start_time: string | null;
  work_end_time: string | null;
  price_amount: string | null;
  price_type: PriceType;
};

export type SaveLabourProfilePayload = {
  skills?: string[];
  about?: string | null;
  location?: string | null;
  work_start_time?: string | null;
  work_end_time?: string | null;
  price_amount?: string | null;
  price_type?: PriceType;
};
