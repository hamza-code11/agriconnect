// src/types/machinery.ts

export type MachineryStatus = "available" | "booked";

export type Machinery = {
  id: number;
  user_id: number;
  name: string;
  price_per_day: string;
  location: string;
  image: string | null;
  status: MachineryStatus;
  booked_until: string | null;
  booked_days: number;
  created_at: string;
  updated_at: string;
};

export type MachineriesResponse = {
  data: Machinery[];
  current_page: number;
  last_page: number;
  total: number;
};

export type CreateMachineryPayload = {
  name: string;
  price_per_day: string;
  location: string;
  image?: any;
};

export type UpdateMachineryPayload = {
  name?: string;
  price_per_day?: string;
  location?: string;
  image?: any;
};

export type PublicMachinery = {
  id: number;
  name: string;
  price_per_day: string;
  location: string;
  image: string | null;
  status: MachineryStatus;
  owner: {
    name: string;
    phone: string;
    avatar: string | null;
  };
};

export type OwnerMachinery = {
  id: number;
  name: string;
  price_per_day: string;
  location: string;
  image: string | null;
};

export type MachineryBookingHistory = {
  id: number;
  farmer: {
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
  created_at: string;
};

// 🔥 Provider Details Response (existing show endpoint)
export type MachineryDetailsResponse = {
  data: {
    id: number;
    name: string;
    price_per_day: string;
    location: string;
    image: string | null;
    status: MachineryStatus;
    booked_until: string | null;
    booked_days: number;
    created_at: string;
    bookings: MachineryBookingHistory[];
  };
};

// 🔥 Farmer Details Response (naya publicShow endpoint)
export type PublicMachineryDetailsResponse = {
  data: {
    id: number;
    name: string;
    price_per_day: string;
    location: string;
    image: string | null;
    status: MachineryStatus;
    booked_until: string | null;
    booked_days: number;
    created_at: string;
    owner: {
      id: number;
      name: string;
      email: string;
      phone: string;
      avatar: string | null;
    };
    owner_machinery: OwnerMachinery[];
  };
};