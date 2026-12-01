import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type Price = {
  id: string;
  name: string;
  icon: IconName;
  price: number; // Rs per 40 kg
  change: number; // % (negative = down)
};

const PRICES: Price[] = [
  { id: "wheat", name: "Wheat", icon: "barley", price: 3500, change: 2.4 },
  { id: "rice", name: "Rice", icon: "rice", price: 6200, change: -1.2 },
  { id: "cotton", name: "Cotton", icon: "cloud-outline", price: 8100, change: 3.1 },
  { id: "sugarcane", name: "Sugarcane", icon: "grass", price: 450, change: 0.8 },
  { id: "maize", name: "Maize", icon: "corn", price: 2400, change: -0.6 },
];

export default function FarmerMarketPrices() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Market Prices</Text>
          <Text style={styles.subtitle}>Today • per 40 kg</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.seeAll, pressed && styles.pressed]}
          onPress={() => router.push("/(farmer)/market" as never)}
          hitSlop={8}
        >
          <Text style={styles.seeAllText}>View All</Text>
          <Ionicons
            name="arrow-forward"
            size={14}
            color={theme.accentPrimary}
          />
        </Pressable>
      </View>

      <View style={styles.card}>
        {PRICES.map((item, index) => {
          const isUp = item.change >= 0;
          return (
            <View
              key={item.id}
              style={[
                styles.row,
                index < PRICES.length - 1 && styles.rowDivider,
              ]}
            >
              <View style={styles.iconBox}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={theme.textSecondary}
                />
              </View>

              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                Rs {item.price.toLocaleString()}
              </Text>

              <View
                style={[
                  styles.changePill,
                  { backgroundColor: isUp ? theme.successLight : theme.dangerLight },
                ]}
              >
                <Ionicons
                  name={isUp ? "caret-up" : "caret-down"}
                  size={10}
                  color={isUp ? theme.success : theme.danger}
                />
                <Text
                  style={[
                    styles.changeText,
                    { color: isUp ? theme.success : theme.danger },
                  ]}
                >
                  {Math.abs(item.change).toFixed(1)}%
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    section: {
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingMd,
      marginTop: theme.spacingLg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd + 1,
    },
    subtitle: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    seeAll: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingXs,
    },
    seeAllText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    pressed: {
      opacity: 0.7,
    },
    card: {
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderLight,
      shadowColor: theme.textPrimary,
      shadowOpacity: 0.05,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 2,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingSm + 4,
      paddingVertical: theme.spacingSm + 2,
    },
    rowDivider: {
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    iconBox: {
      width: 34,
      height: 34,
      borderRadius: theme.radiusSm + 2,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
    },
    name: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm + 1,
    },
    price: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontSm + 1,
    },
    changePill: {
      minWidth: 58,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      paddingVertical: 3,
      borderRadius: theme.radiusFull,
    },
    changeText: {
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
  });

  