// src/config/env.ts

// ==================== BASE URLs ====================
const BASE_URL_LOCAL = "http://192.168.18.124:8000/api";     // asli phone (same WiFi)
const BASE_URL_EMULATOR = "http://10.0.2.2:8000/api";        // Android emulator
const BASE_URL_LIVE = "https://your-live-domain.com/api";    // live server

// ==================== YAHAN SE SWITCH KARO ====================
// "local" | "emulator" | "live"
const ENV: "local" | "emulator" | "live" = "local";

const URLS = {
  local: BASE_URL_LOCAL,
  emulator: BASE_URL_EMULATOR,
  live: BASE_URL_LIVE,
};

export const API_URL = URLS[ENV];
export const STORAGE_URL = API_URL.replace("/api", "/storage");
