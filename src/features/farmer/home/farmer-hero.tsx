import { useAuth } from "@/context/AuthContext";
import { View } from "react-native";

import HeroBackground from "@/features/farmer/home/hero-background";
import { useWeather } from "@/hooks/use-weather";
import { getGreeting } from "@/utils/greeting";

import FarmerGreeting from "./farmer-greeting";
import WeatherCard from "./weather-card";

const HEADER_HEIGHT = 38;

export default function FarmerHero() {
  const { user } = useAuth();
  const { weather, error } = useWeather();

  return (
    <HeroBackground image={require("@/assets/images/farm-hero.webp")}>
      <View style={{ height: HEADER_HEIGHT }} />

      <FarmerGreeting
        greeting={getGreeting()}
        name={user?.first_name || "Farmer"}
        tagline="Your farm is growing beautifully."
      />

      <WeatherCard
        temperature={weather?.temperature ?? 0}
        condition={weather?.condition ?? (error ? "Unavailable" : "Loading...")}
        humidity={weather?.humidity ?? 0}
        windSpeed={weather?.windSpeed ?? 0}
        icon={weather?.icon}
      />
    </HeroBackground>
  );
}
