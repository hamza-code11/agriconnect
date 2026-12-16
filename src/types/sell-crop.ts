export type SellCropStatus = "open" | "closed" | "sold";

export type SellCrop = {
  id: number;
  crop_name: string;
  crop_type: string;
  quantity: string;
  expected_price: string;
  image: string | null;
  negotiable: boolean;
  status: SellCropStatus;
  created_at: string;
  farmer?: {
    id: number;
    name: string;
    phone: string;
    avatar: string | null;
  };
};

export type SellCropsResponse = {
  data: SellCrop[];
  current_page: number;
  last_page: number;
  total: number;
};

export type CreateSellCropPayload = {
  crop_name: string;
  crop_type: string;
  quantity: string;
  expected_price: string;
  negotiable?: boolean;
  image?: any;
};

export type SellCropOffer = {
  id: number;
  offered_price: string;
  message: string | null;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
  buyer: {
    id: number;
    name: string;
    phone: string;
    email: string;
    avatar: string | null;
  };
};
