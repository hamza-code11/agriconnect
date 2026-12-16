// src/types/cropname.ts
export type Cropname = {
  id: number;
  name: string;
};

export type CropnameResponse = {
  data: Cropname[];
  current_page: number;
  last_page: number;
  total: number;
};
