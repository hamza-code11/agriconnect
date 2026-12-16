// src/types/booking.ts
export type FarmerBooking = {
  id: number;
  machinery: {
    id: number;
    name: string;
    image: string | null;
    location: string;
  };
  provider: {
    name: string;
    phone: string;
    avatar: string | null;
  };
  start_date: string;
  end_date: string;
  total_days: number;
  price_per_day: string;
  total_amount: string;
  status: "booked" | "completed" | "cancelled";
  booking_code: string;
};
