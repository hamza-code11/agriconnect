// src/types/sell-crop.ts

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
  orders_count?: number;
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

// ============================================
// OFFER / PURCHASE TYPES
// ============================================

export type OfferType = "purchase" | "offer";
export type OfferStatus = "pending" | "accepted" | "rejected";

// Farmer side — received offers/purchases
export type SellCropOffer = {
  id: number;
  type: OfferType;
  requested_quantity: string;
  offered_price: string;
  message: string | null;
  status: OfferStatus;
  created_at: string;
  buyer: {
    id: number;
    name: string;
    phone: string;
    email: string;
    avatar: string | null;
  };
};

// Buyer side — own offers/purchases
export type BuyerOffer = {
  id: number;
  type: OfferType;
  requested_quantity: string;
  offered_price: string;
  message: string | null;
  status: OfferStatus;
  created_at: string;
  sell_crop: {
    id: number;
    crop_name: string;
    crop_type: string;
    quantity: string;
    expected_price: string;
    image: string | null;
    status: SellCropStatus;
  };
  farmer: {
    id: number;
    name: string;
    phone: string;
    avatar: string | null;
  };
};

export type BuyerOffersResponse = {
  data: BuyerOffer[];
  current_page: number;
  last_page: number;
  total: number;
};

export type CreateBuyerOfferPayload = {
  sell_crop_id: number;
  type: OfferType;
  requested_quantity: string;
  offered_price?: number; // required only if type=offer
  message?: string;
};
