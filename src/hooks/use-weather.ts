import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import type { ComponentProps } from "react";
import { useEffect, useState } from "react";

export type WeatherIcon = ComponentProps<typeof Ionicons>["name"];

export type Weather = {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: WeatherIcon;
};

type Coords = { latitude: number; longitude: number };

const DEFAULT_COORDS: Coords = { latitude: 24.8607, longitude: 67.0011 }; // Karachi (sirf fallback)
const REQUEST_TIMEOUT_MS = 10_000;
const REFRESH_MS = 15 * 60 * 1000;

const getCondition = (code: number): string => {
  if (code === 0) return "Clear Sky";
  if (code <= 2) return "Partly Cloudy";
  if (code === 3) return "Cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rainy";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain Showers";
  if (code <= 86) return "Snow Showers";
  return "Thunderstorm";
};

const getIcon = (code: number, isDay: boolean): WeatherIcon => {
  if (code === 0) return isDay ? "sunny" : "moon";
  if (code <= 2) return isDay ? "partly-sunny" : "cloudy-night";
  if (code === 3) return "cloudy";
  if (code <= 48) return "cloud";
  if (code <= 67) return "rainy";
  if (code <= 77) return "snow";
  if (code <= 82) return "rainy";
  if (code <= 86) return "snow";
  return "thunderstorm";
};

const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timeout")), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      }
    );
  });

// Device ki location. Weather is ka intezaar nahi karta.
function useDeviceCoords() {
  const [coords, setCoords] = useState<Coords | null>(null);

  useEffect(() => {
    let active = true;

    const resolve = async () => {
      try {
        let perm = await Location.getForegroundPermissionsAsync();
        if (perm.status !== "granted") {
          perm = await Location.requestForegroundPermissionsAsync();
        }
        if (perm.status !== "granted") return;

        // 1) Last known (jaldi mil jati hai)
        try {
          const last = await withTimeout(
            Location.getLastKnownPositionAsync(),
            3000
          );
          if (last && active) {
            setCoords({
              latitude: last.coords.latitude,
              longitude: last.coords.longitude,
            });
          }
        } catch {}

        // 2) Taza location (max 10 second)
        const pos = await withTimeout(
          Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Low,
          }),
          10_000
        );
        if (active) {
          setCoords({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        }
      } catch (e) {
        console.log("[useWeather] location unavailable:", e);
      }
    };

    resolve();
    return () => {
      active = false;
    };
  }, []);

  return coords;
}

export function useWeather() {
  const deviceCoords = useDeviceCoords();
  const { latitude, longitude } = deviceCoords ?? DEFAULT_COORDS;

  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;

    const load = async () => {
      controller = new AbortController();
      const timer = setTimeout(() => controller?.abort(), REQUEST_TIMEOUT_MS);

      try {
        const url =
          `https://api.open-meteo.com/v1/forecast` +
          `?latitude=${latitude}&longitude=${longitude}` +
          `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        const c = data?.current;
        if (!c) throw new Error("Invalid response");

        const code = Number(c.weather_code);
        const isDay = c.is_day === 1;

        if (!active) return;
        setWeather({
          temperature: Math.round(c.temperature_2m),
          condition: getCondition(code),
          humidity: Math.round(c.relative_humidity_2m),
          windSpeed: Math.round(c.wind_speed_10m),
          icon: getIcon(code, isDay),
        });
        setError(null);
      } catch (e: any) {
        console.log("[useWeather] error:", e);
        if (active) setError(e?.message ?? "Failed");
      } finally {
        clearTimeout(timer);
        if (active) setLoading(false);
      }
    };

    load();
    const interval = setInterval(load, REFRESH_MS);

    return () => {
      active = false;
      clearInterval(interval);
      controller?.abort();
    };
  }, [latitude, longitude]);

  return { weather, loading, error };
}
