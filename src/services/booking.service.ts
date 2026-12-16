// src/services/booking.service.ts
import { api } from "@/lib/api";
import { FarmerBooking } from "@/types/booking";

export const bookingService = {
  generateCode: async (machineryId: number): Promise<{ code: string; expires_at: string; message: string }> => {
    const res = await api.post("/booking-codes/generate", { machinery_id: machineryId });
    return res.data;
  },

  getActiveCode: async (machineryId: number): Promise<{ code: string | null; expires_at: string | null }> => {
    const res = await api.get("/booking-codes/active", { params: { machinery_id: machineryId } });
    return res.data;
  },

  verifyCode: async (code: string) => {
    const res = await api.post("/bookings/verify-code", { code });
    return res.data.data;
  },

  createBooking: async (data: { code: string; start_date: string; total_days: number }) => {
    const res = await api.post("/bookings", data);
    return res.data;
  },

  getProviderHistory: async (page = 1) => {
    const res = await api.get("/bookings/provider-history", { params: { page, per_page: 10 } });
    return res.data;
  },

  getFarmerHistory: async (page = 1): Promise<{ data: FarmerBooking[] }> => {
    const res = await api.get("/bookings/farmer-history", { params: { page, per_page: 10 } });
    return res.data;
  },
};
