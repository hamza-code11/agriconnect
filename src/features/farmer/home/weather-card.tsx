import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import type { ComponentProps } from "react";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon?: ComponentProps<typeof Ionicons>["name"];
};

export default function WeatherCard({
  temperature,
  condition,
  humidity,
  windSpeed,
  icon = "partly-sunny",
}: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <LinearGradient
      colors={[theme.accentGradient[0], theme.accentGradient[1]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.main}>
        <View style={styles.block}>
          <Ionicons name={icon} size={46} color="#FFD76A" />
          <View>
            <Text style={styles.temp}>{temperature}°C</Text>
            <Text style={styles.condition}>{condition}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <MaterialCommunityIcons
            name="water-outline"
            size={24}
            color="#FFFFFF"
          />
          <View>
            <Text style={styles.label}>Humidity</Text>
            <Text style={styles.value}>{humidity}%</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <MaterialCommunityIcons
            name="weather-windy"
            size={24}
            color="#FFFFFF"
          />
          <View>
            <Text style={styles.label}>Wind</Text>
            <Text style={styles.value}>{windSpeed} km/h</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      borderRadius: theme.radiusLg,
      overflow: "hidden",
    },
    main: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: theme.spacingMd,
    },
    block: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    temp: {
      color: "#FFFFFF",
      fontFamily: theme.extraBold,
      fontSize: theme.font2Xl,
    },
    condition: {
      color: "rgba(255,255,255,0.9)",
      fontFamily: theme.medium,
      fontSize: theme.fontXs + 1,
    },
    label: {
      color: "rgba(255,255,255,0.85)",
      fontFamily: theme.regular,
      fontSize: theme.fontXs + 1,
    },
    value: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    divider: {
      width: 1,
      height: 38,
      backgroundColor: "rgba(255,255,255,0.3)",
    },
  });
  