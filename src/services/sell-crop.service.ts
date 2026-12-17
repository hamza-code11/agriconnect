import { api } from "@/lib/api";
import type {
  BuyerOffer,
  BuyerOffersResponse,
  CreateBuyerOfferPayload,
  CreateSellCropPayload,
  SellCrop,
  SellCropOffer,
  SellCropsResponse,
} from "@/types/sell-crop";

export const sellCropService = {
  // Farmer: list
  getFarmerCrops: async (page = 1, status?: string): Promise<SellCropsResponse> => {
    const res = await api.get("/farmer/sell-crops", {
      params: { page, per_page: 10, ...(status && { status }) },
    });
    return res.data;
  },

  // Farmer: single
  getFarmerCrop: async (id: number): Promise<{ data: SellCrop }> => {
    const res = await api.get(`/farmer/sell-crops/${id}`);
    return res.data;
  },

  // Farmer: create
  addCrop: async (data: CreateSellCropPayload): Promise<{ message: string; crop: SellCrop }> => {
    const formData = new FormData();
    formData.append("crop_name", data.crop_name);
    formData.append("crop_type", data.crop_type);
    formData.append("quantity", data.quantity);
    formData.append("expected_price", data.expected_price);
    formData.append("negotiable", data.negotiable ? "1" : "0");

    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `crop.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const res = await api.post("/farmer/sell-crops", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  // Farmer: update
  updateCrop: async (id: number, data: any): Promise<{ message: string; crop: SellCrop }> => {
    const formData = new FormData();
    formData.append("_method", "PUT");

    if (data.crop_name) formData.append("crop_name", data.crop_name);
    if (data.crop_type) formData.append("crop_type", data.crop_type);
    if (data.quantity) formData.append("quantity", data.quantity);
    if (data.expected_price) formData.append("expected_price", data.expected_price);
    if (data.negotiable !== undefined) formData.append("negotiable", data.negotiable ? "1" : "0");
    if (data.status) formData.append("status", data.status);

    if (data.image) {
      const uriParts = data.image.uri.split(".");
      const fileType = uriParts[uriParts.length - 1];
      formData.append("image", {
        uri: data.image.uri,
        name: `crop.${fileType}`,
        type: `image/${fileType}`,
      } as any);
    }

    const res = await api.post(`/farmer/sell-crops/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  deleteCrop: async (id: number): Promise<{ message: string }> => {
    const res = await api.delete(`/farmer/sell-crops/${id}`);
    return res.data;
  },

  // Offers
  getCropOffers: async (cropId: number): Promise<{ data: SellCropOffer[] }> => {
    const res = await api.get(`/farmer/sell-crops/${cropId}/offers`);
    return res.data;
  },

  updateOfferStatus: async (
    offerId: number,
    status: "accepted" | "rejected"
  ): Promise<{ message: string }> => {
    const res = await api.patch(`/sell-crop-offers/${offerId}/status`, { status });
    return res.data;
  },

  // Buyer: public
  getPublicCrops: async (search?: string): Promise<SellCropsResponse> => {
    const res = await api.get("/sell-crops/public", {
      params: { ...(search && { search }) },
    });
    return res.data;
  },




  // ============================================
  // BUYER: Purchase / Offer
  // ============================================

  // Buyer: place purchase or send offer
  createBuyerOffer: async (
    data: CreateBuyerOfferPayload
  ): Promise<{ message: string; offer: any }> => {
    const res = await api.post("/sell-crop-offers", data);
    return res.data;
  },

  // Buyer: get own offers/purchases (paginated)
  getBuyerOffers: async (
    page = 1,
    filters?: { status?: string; type?: string }
  ): Promise<BuyerOffersResponse> => {
    const res = await api.get("/buyer/offers", {
      params: {
        page,
        per_page: 10,
        ...(filters?.status && { status: filters.status }),
        ...(filters?.type && { type: filters.type }),
      },
    });
    return res.data;
  },

  // Buyer: get single offer detail
  getBuyerOffer: async (id: number): Promise<{ data: BuyerOffer }> => {
    const res = await api.get(`/buyer/offers/${id}`);
    return res.data;
  },
};


