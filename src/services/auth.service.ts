// src/services/auth.service.ts
import { api } from "@/lib/api";
import type { User } from "@/types/user";

export type LoginResponse = {
  message: string;
  token: string;
  user: User;
};

export const authService = {
  login: async (credentials: { email: string; password: string }): Promise<LoginResponse> => {
    const response = await api.post("/login", credentials);
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await api.post("/logout");
  },

  getProfile: async (): Promise<{ user: User }> => {
    const response = await api.get("/user");
    return response.data;
  },
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const response = await api.post("/forgot-password", { email });
    return response.data;
  },

  verifyOtp: async (data: { email: string; otp: string }): Promise<{ message: string; reset_token: string }> => {
    const response = await api.post("/verify-otp", data);
    return response.data;
  },

  resetPassword: async (data: { email: string; reset_token: string; password: string; password_confirmation: string }): Promise<{ message: string }> => {
    const response = await api.post("/reset-password", data);
    return response.data;
  },
  register: async (data: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
    role: string;
  }): Promise<{ message: string; user: any; token: string | null }> => {
    const response = await api.post("/register", data);
    return response.data;
  },
};
