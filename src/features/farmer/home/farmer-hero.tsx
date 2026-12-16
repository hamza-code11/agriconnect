// src/features/farmer/home/farmer-hero.tsx
import { useAuth } from "@/context/AuthContext";
import { View } from "react-native";

import HeroBackground from "@/features/farmer/home/hero-background";
import { getGreeting } from "@/utils/greeting";

import FarmerGreeting from "./farmer-greeting";
import WeatherCard from "./weather-card";

const HEADER_HEIGHT = 38;

export default function FarmerHero() {
  const { user } = useAuth();

  return (
    <HeroBackground image={require("@/assets/images/farm-hero.webp")}>
      <View style={{ height: HEADER_HEIGHT }} />

      <FarmerGreeting
        greeting={getGreeting()}
        name={user?.first_name || "Farmer"}
        tagline="Your farm is growing beautifully."
      />

      <WeatherCard
        temperature={32}
        condition="Partly Cloudy"
        humidity={58}
        windSpeed={12}
      />
    </HeroBackground>
  );
}