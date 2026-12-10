// src/types/user.ts
export type UserRole = "user" | "farmer" | "labourer" | "machinery_provider" | "buyer" | "admin";

export type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: UserRole;
  image?: string | null;
};
